<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Vendas</h1>
        <p class="mt-1 text-sm text-muted">
          Histórico completo de vendas e transações da farmácia.
        </p>
      </div>
      <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
        <IconBase name="plus" :size="16" /> Nova venda
      </button>
    </div>

    <CardComponent title="Histórico de Vendas" subtitle="Filtre por status ou período" icon="shopping-bag">
      <template #toolbar>
        <div class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar cliente..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos os status</option>
            <option value="Concluída">Concluída</option>
            <option value="Pendente">Pendente</option>
            <option value="Cancelada">Cancelada</option>
          </select>
          <select
            v-model="pagamentoFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos os pagamentos</option>
            <option value="Dinheiro">Dinheiro</option>
            <option value="Cartão de Crédito">Cartão de Crédito</option>
            <option value="Cartão de Débito">Cartão de Débito</option>
            <option value="Pix">Pix</option>
          </select>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} {{ selected.length === 1 ? 'venda' : 'vendas' }} selecionada{{ selected.length === 1 ? '' : 's' }}
        </span>
        <div class="flex gap-2">
          <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
          <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Estornar</button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="w-12 py-3">
                <input
                  type="checkbox"
                  :checked="allSelected"
                  class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                  @change="toggleAll"
                />
              </th>
              <th class="py-3 pr-4 font-medium">Venda</th>
              <th class="py-3 pr-4 font-medium">Cliente</th>
              <th class="py-3 pr-4 font-medium">Itens</th>
              <th class="py-3 pr-4 font-medium">Total</th>
              <th class="py-3 pr-4 font-medium">Pagamento</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium">Data</th>
              <th class="py-3 pr-4 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in filteredRows" :key="row.id" class="text-body">
              <td class="py-3">
                <input
                  type="checkbox"
                  v-model="selected"
                  :value="row.id"
                  class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                />
              </td>
              <td class="py-3 pr-4 font-mono text-xs text-muted">#{{ row.id.padStart(6, '0') }}</td>
              <td class="py-3 pr-4">
                <div class="flex items-center gap-3">
                  <span class="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                    {{ row.initials }}
                  </span>
                  <span class="font-medium text-heading">{{ row.cliente }}</span>
                </div>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.itens }} item{{ row.itens !== 1 ? 's' : '' }}</td>
              <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.total }}</td>
              <td class="py-3 pr-4">
                <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                  {{ row.pagamento }}
                </span>
              </td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusClass(row.status)]">
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.data }}</td>
              <td class="py-3 pr-4">
                <div class="flex items-center justify-end gap-1">
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="eye" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="download" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15">
                    <IconBase name="trash" :size="16" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="9" class="py-8 text-center text-sm text-muted">
                Nenhuma venda encontrada.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} vendas</span>
          <div class="flex items-center gap-1">
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
          </div>
        </div>
      </template>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()
onMounted(() => ui.setPageTitle('Vendas'))

interface Venda {
  id: string
  cliente: string
  initials: string
  itens: number
  total: string
  pagamento: string
  status: string
  data: string
}

const rows: Venda[] = [
  { id: '12041', cliente: 'Ana Paula Ferreira', initials: 'AF', itens: 3, total: '142,70', pagamento: 'Pix', status: 'Concluída', data: 'Hoje, 10:14' },
  { id: '12040', cliente: 'Carlos Eduardo Lima', initials: 'CL', itens: 1, total: '18,50', pagamento: 'Dinheiro', status: 'Concluída', data: 'Hoje, 09:37' },
  { id: '12039', cliente: 'Mariana Oliveira', initials: 'MO', itens: 2, total: '85,30', pagamento: 'Cartão de Crédito', status: 'Pendente', data: 'Hoje, 09:05' },
  { id: '12038', cliente: 'Roberto Santos', initials: 'RS', itens: 4, total: '213,80', pagamento: 'Cartão de Débito', status: 'Concluída', data: 'Ontem, 17:52' },
  { id: '12037', cliente: 'Fernanda Costa', initials: 'FC', itens: 1, total: '54,90', pagamento: 'Pix', status: 'Cancelada', data: 'Ontem, 15:33' },
  { id: '12036', cliente: 'João Ribeiro', initials: 'JR', itens: 2, total: '61,40', pagamento: 'Dinheiro', status: 'Concluída', data: 'Ontem, 14:20' },
  { id: '12035', cliente: 'Silvia Monteiro', initials: 'SM', itens: 5, total: '389,50', pagamento: 'Cartão de Crédito', status: 'Concluída', data: '27/06/2026' },
  { id: '12034', cliente: 'Marcos Andrade', initials: 'MA', itens: 1, total: '42,90', pagamento: 'Pix', status: 'Concluída', data: '27/06/2026' },
  { id: '12033', cliente: 'Patrícia Gomes', initials: 'PG', itens: 3, total: '118,60', pagamento: 'Cartão de Débito', status: 'Pendente', data: '26/06/2026' },
  { id: '12032', cliente: 'Lucas Barbosa', initials: 'LB', itens: 2, total: '77,20', pagamento: 'Dinheiro', status: 'Concluída', data: '26/06/2026' },
]

const search = ref('')
const statusFilter = ref('')
const pagamentoFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.cliente.toLowerCase().includes(search.value.toLowerCase())) return false
    if (statusFilter.value && r.status !== statusFilter.value) return false
    if (pagamentoFilter.value && r.pagamento !== pagamentoFilter.value) return false
    return true
  })
)

const allSelected = computed(
  () => filteredRows.value.length > 0 && filteredRows.value.every((r) => selected.value.includes(r.id))
)

function toggleAll() {
  if (allSelected.value) selected.value = []
  else selected.value = filteredRows.value.map((r) => r.id)
}

function statusClass(status: string) {
  if (status === 'Concluída') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Pendente') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
