<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Fornecedores</h1>
        <p class="mt-1 text-sm text-muted">
          Cadastro e gestão de distribuidores e laboratórios parceiros.
        </p>
      </div>
      <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
        <IconBase name="plus" :size="16" /> Novo fornecedor
      </button>
    </div>

    <CardComponent title="Fornecedores e Distribuidores" subtitle="Busque por razão social, CNPJ ou categoria" icon="truck">
      <template #toolbar>
        <div class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Nome ou CNPJ..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="categoriaFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todas as categorias</option>
            <option value="Laboratório">Laboratório</option>
            <option value="Distribuidora">Distribuidora</option>
            <option value="Importadora">Importadora</option>
          </select>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos os status</option>
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
            <option value="Em análise">Em análise</option>
          </select>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} {{ selected.length === 1 ? 'fornecedor' : 'fornecedores' }} selecionado{{ selected.length === 1 ? '' : 's' }}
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
              <th class="py-3 pr-4 font-medium">Razão Social</th>
              <th class="py-3 pr-4 font-medium">CNPJ</th>
              <th class="py-3 pr-4 font-medium">Contato</th>
              <th class="py-3 pr-4 font-medium">Categoria</th>
              <th class="py-3 pr-4 font-medium">Prazo de entrega</th>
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
                <p class="font-medium text-heading">{{ row.razaoSocial }}</p>
                <p class="text-xs text-muted">{{ row.nomeFantasia }}</p>
              </td>
              <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.cnpj }}</td>
              <td class="py-3 pr-4">
                <p class="text-heading">{{ row.contato }}</p>
                <p class="text-xs text-muted">{{ row.telefone }}</p>
              </td>
              <td class="py-3 pr-4">
                <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400">
                  {{ row.categoria }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.prazo }}</td>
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
                Nenhum fornecedor encontrado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} fornecedores</span>
          <div class="flex items-center gap-1">
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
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
onMounted(() => ui.setPageTitle('Fornecedores'))

interface Fornecedor {
  id: string
  razaoSocial: string
  nomeFantasia: string
  cnpj: string
  contato: string
  telefone: string
  categoria: string
  prazo: string
  status: string
}

const rows: Fornecedor[] = [
  { id: '1', razaoSocial: 'EMS S/A', nomeFantasia: 'EMS Genéricos', cnpj: '57.507.378/0001-41', contato: 'Marcos Alves', telefone: '(11) 4133-3000', categoria: 'Laboratório', prazo: '3 dias úteis', status: 'Ativo' },
  { id: '2', razaoSocial: 'Eurofarma Laboratórios S/A', nomeFantasia: 'Eurofarma', cnpj: '61.190.096/0001-92', contato: 'Carla Mendes', telefone: '(11) 3527-2200', categoria: 'Laboratório', prazo: '5 dias úteis', status: 'Ativo' },
  { id: '3', razaoSocial: 'Profarma Distribuidora S/A', nomeFantasia: 'Profarma', cnpj: '31.505.073/0001-00', contato: 'Juliana Rodrigues', telefone: '(21) 3973-6100', categoria: 'Distribuidora', prazo: '2 dias úteis', status: 'Ativo' },
  { id: '4', razaoSocial: 'Cimed Indústria de Medicamentos', nomeFantasia: 'Cimed', cnpj: '08.598.259/0001-44', contato: 'Paulo Henrique', telefone: '(19) 3547-9000', categoria: 'Laboratório', prazo: '4 dias úteis', status: 'Ativo' },
  { id: '5', razaoSocial: 'Medley Indústria Farmacêutica', nomeFantasia: 'Medley', cnpj: '03.600.062/0001-09', contato: 'Fernanda Lima', telefone: '(11) 3604-0060', categoria: 'Laboratório', prazo: '5 dias úteis', status: 'Em análise' },
  { id: '6', razaoSocial: 'Distribuidora Panarello Ltda', nomeFantasia: 'Panarello Farma', cnpj: '22.456.123/0001-77', contato: 'Ricardo Panarello', telefone: '(11) 98754-3210', categoria: 'Distribuidora', prazo: '1 dia útil', status: 'Ativo' },
  { id: '7', razaoSocial: 'Pharma Import Brasil S/A', nomeFantasia: 'PharmaImport', cnpj: '44.789.321/0001-55', contato: 'Beatriz Campos', telefone: '(21) 97654-2109', categoria: 'Importadora', prazo: '15 dias úteis', status: 'Inativo' },
]

const search = ref('')
const categoriaFilter = ref('')
const statusFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value) {
      const s = search.value.toLowerCase()
      if (!r.razaoSocial.toLowerCase().includes(s) && !r.nomeFantasia.toLowerCase().includes(s) && !r.cnpj.includes(s)) return false
    }
    if (categoriaFilter.value && r.categoria !== categoriaFilter.value) return false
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
  if (status === 'Em análise') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
}
</script>
