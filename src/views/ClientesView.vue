<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Clientes</h1>
        <p class="mt-1 text-sm text-muted">
          Cadastro e histórico de compras dos clientes da farmácia.
        </p>
      </div>
      <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
        <IconBase name="plus" :size="16" /> Novo cliente
      </button>
    </div>

    <CardComponent title="Base de Clientes" subtitle="Busque por nome, CPF ou e-mail" icon="users">
      <template #toolbar>
        <div class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Nome, CPF ou e-mail..."
              class="h-9 w-52 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos</option>
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
          </select>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} {{ selected.length === 1 ? 'cliente' : 'clientes' }} selecionado{{ selected.length === 1 ? '' : 's' }}
        </span>
        <div class="flex gap-2">
          <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
          <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Excluir</button>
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
              <th class="py-3 pr-4 font-medium">Cliente</th>
              <th class="py-3 pr-4 font-medium">CPF</th>
              <th class="py-3 pr-4 font-medium">Telefone</th>
              <th class="py-3 pr-4 font-medium">Total de compras</th>
              <th class="py-3 pr-4 font-medium">Última compra</th>
              <th class="py-3 pr-4 font-medium">Status</th>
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
              <td class="py-3 pr-4">
                <div class="flex items-center gap-3">
                  <span class="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                    {{ row.initials }}
                  </span>
                  <div>
                    <p class="font-medium text-heading">{{ row.nome }}</p>
                    <p class="text-xs text-muted">{{ row.email }}</p>
                  </div>
                </div>
              </td>
              <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.cpf }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.telefone }}</td>
              <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.totalCompras }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.ultimaCompra }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusClass(row.status)]">
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4">
                <div class="flex items-center justify-end gap-1">
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="eye" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="edit" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15">
                    <IconBase name="trash" :size="16" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="8" class="py-8 text-center text-sm text-muted">
                Nenhum cliente encontrado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} clientes</span>
          <div class="flex items-center gap-1">
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">3</button>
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
onMounted(() => ui.setPageTitle('Clientes'))

interface Cliente {
  id: string
  nome: string
  initials: string
  email: string
  cpf: string
  telefone: string
  totalCompras: string
  ultimaCompra: string
  status: string
}

const rows: Cliente[] = [
  { id: '1', nome: 'Ana Paula Ferreira', initials: 'AF', email: 'ana.ferreira@email.com', cpf: '123.456.789-01', telefone: '(11) 98765-4321', totalCompras: '1.847,30', ultimaCompra: '28/06/2026', status: 'Ativo' },
  { id: '2', nome: 'Carlos Eduardo Lima', initials: 'CL', email: 'carlos.lima@email.com', cpf: '234.567.890-12', telefone: '(11) 97654-3210', totalCompras: '342,50', ultimaCompra: '28/06/2026', status: 'Ativo' },
  { id: '3', nome: 'Mariana Oliveira', initials: 'MO', email: 'mariana.oliveira@email.com', cpf: '345.678.901-23', telefone: '(21) 96543-2109', totalCompras: '2.210,80', ultimaCompra: '28/06/2026', status: 'Ativo' },
  { id: '4', nome: 'Roberto Santos', initials: 'RS', email: 'roberto.santos@email.com', cpf: '456.789.012-34', telefone: '(31) 95432-1098', totalCompras: '5.640,00', ultimaCompra: '27/06/2026', status: 'Ativo' },
  { id: '5', nome: 'Fernanda Costa', initials: 'FC', email: 'fernanda.costa@email.com', cpf: '567.890.123-45', telefone: '(11) 94321-0987', totalCompras: '128,90', ultimaCompra: '27/06/2026', status: 'Inativo' },
  { id: '6', nome: 'João Ribeiro', initials: 'JR', email: 'joao.ribeiro@email.com', cpf: '678.901.234-56', telefone: '(11) 93210-9876', totalCompras: '980,40', ultimaCompra: '26/06/2026', status: 'Ativo' },
  { id: '7', nome: 'Silvia Monteiro', initials: 'SM', email: 'silvia.monteiro@email.com', cpf: '789.012.345-67', telefone: '(41) 92109-8765', totalCompras: '3.520,70', ultimaCompra: '25/06/2026', status: 'Ativo' },
  { id: '8', nome: 'Marcos Andrade', initials: 'MA', email: 'marcos.andrade@email.com', cpf: '890.123.456-78', telefone: '(11) 91098-7654', totalCompras: '210,90', ultimaCompra: '25/06/2026', status: 'Inativo' },
  { id: '9', nome: 'Patrícia Gomes', initials: 'PG', email: 'patricia.gomes@email.com', cpf: '901.234.567-89', telefone: '(21) 90987-6543', totalCompras: '1.390,20', ultimaCompra: '26/06/2026', status: 'Ativo' },
  { id: '10', nome: 'Lucas Barbosa', initials: 'LB', email: 'lucas.barbosa@email.com', cpf: '012.345.678-90', telefone: '(11) 89876-5432', totalCompras: '770,00', ultimaCompra: '26/06/2026', status: 'Ativo' },
]

const search = ref('')
const statusFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value) {
      const s = search.value.toLowerCase()
      if (!r.nome.toLowerCase().includes(s) && !r.email.toLowerCase().includes(s) && !r.cpf.includes(s)) return false
    }
    if (statusFilter.value && r.status !== statusFilter.value) return false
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
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
}
</script>
