<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Medicamentos</h1>
        <p class="mt-1 text-sm text-muted">
          Gerencie o catálogo e estoque de medicamentos da farmácia.
        </p>
      </div>
      <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
        <IconBase name="plus" :size="16" /> Novo medicamento
      </button>
    </div>

    <CardComponent title="Catálogo de Medicamentos" subtitle="Filtre por categoria e busque por nome ou princípio ativo" icon="pill">
      <template #toolbar>
        <div class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="categoriaFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todas as categorias</option>
            <option value="Antibiótico">Antibiótico</option>
            <option value="Analgésico">Analgésico</option>
            <option value="Anti-hipertensivo">Anti-hipertensivo</option>
            <option value="Vitamina">Vitamina</option>
            <option value="Genérico">Genérico</option>
            <option value="Dermocosméticos">Dermocosméticos</option>
          </select>
          <select
            v-model="estoqueFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos os estoques</option>
            <option value="ok">Em estoque</option>
            <option value="baixo">Estoque baixo</option>
            <option value="zero">Sem estoque</option>
          </select>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} {{ selected.length === 1 ? 'medicamento' : 'medicamentos' }} selecionado{{ selected.length === 1 ? '' : 's' }}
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
              <th class="py-3 pr-4 font-medium">Nome / Princípio Ativo</th>
              <th class="py-3 pr-4 font-medium">Categoria</th>
              <th class="py-3 pr-4 font-medium">Fabricante</th>
              <th class="py-3 pr-4 font-medium">Preço</th>
              <th class="py-3 pr-4 font-medium">Estoque</th>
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
                <p class="font-medium text-heading">{{ row.nome }}</p>
                <p class="text-xs text-muted">{{ row.principio }}</p>
              </td>
              <td class="py-3 pr-4">
                <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400">
                  {{ row.categoria }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.fabricante }}</td>
              <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.preco }}</td>
              <td class="py-3 pr-4">
                <span :class="['text-sm font-medium', estoqueColor(row.qtd)]">{{ row.qtd }} un.</span>
              </td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusClass(row.qtd)]">
                  {{ statusLabel(row.qtd) }}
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
                Nenhum medicamento encontrado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} medicamentos</span>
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
onMounted(() => ui.setPageTitle('Medicamentos'))

interface Medicamento {
  id: string
  nome: string
  principio: string
  categoria: string
  fabricante: string
  preco: string
  qtd: number
}

const rows: Medicamento[] = [
  { id: '1', nome: 'Amoxicilina 500mg cx.21', principio: 'Amoxicilina tri-hidratada', categoria: 'Antibiótico', fabricante: 'EMS', preco: '42,90', qtd: 8 },
  { id: '2', nome: 'Dipirona 1g cx.20', principio: 'Metamizol sódico', categoria: 'Analgésico', fabricante: 'Medley', preco: '18,50', qtd: 145 },
  { id: '3', nome: 'Losartana 50mg cx.30', principio: 'Losartana potássica', categoria: 'Anti-hipertensivo', fabricante: 'Germed', preco: '31,20', qtd: 63 },
  { id: '4', nome: 'Vitamina D 2000UI cx.30', principio: 'Colecalciferol', categoria: 'Vitamina', fabricante: 'Cimed', preco: '54,90', qtd: 0 },
  { id: '5', nome: 'Omeprazol 20mg cx.28', principio: 'Omeprazol', categoria: 'Genérico', fabricante: 'Eurofarma', preco: '22,80', qtd: 210 },
  { id: '6', nome: 'Cetoconazol Shampoo 2%', principio: 'Cetoconazol', categoria: 'Dermocosméticos', fabricante: 'Mantecorp', preco: '38,40', qtd: 34 },
  { id: '7', nome: 'Azitromicina 500mg cx.3', principio: 'Azitromicina di-hidratada', categoria: 'Antibiótico', fabricante: 'Pfizer', preco: '67,90', qtd: 12 },
  { id: '8', nome: 'Atenolol 25mg cx.30', principio: 'Atenolol', categoria: 'Anti-hipertensivo', fabricante: 'Sandoz', preco: '14,70', qtd: 88 },
  { id: '9', nome: 'Vitamina C 1g efervescente cx.10', principio: 'Ácido ascórbico', categoria: 'Vitamina', fabricante: 'Cimed', preco: '28,90', qtd: 5 },
  { id: '10', nome: 'Ibuprofeno 600mg cx.20', principio: 'Ibuprofeno', categoria: 'Analgésico', fabricante: 'EMS', preco: '29,50', qtd: 71 },
]

const search = ref('')
const categoriaFilter = ref('')
const estoqueFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value) {
      const s = search.value.toLowerCase()
      if (!r.nome.toLowerCase().includes(s) && !r.principio.toLowerCase().includes(s)) return false
    }
    if (categoriaFilter.value && r.categoria !== categoriaFilter.value) return false
    if (estoqueFilter.value === 'ok' && r.qtd <= 10) return false
    if (estoqueFilter.value === 'baixo' && (r.qtd === 0 || r.qtd > 10)) return false
    if (estoqueFilter.value === 'zero' && r.qtd !== 0) return false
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

function statusLabel(qtd: number) {
  if (qtd === 0) return 'Sem estoque'
  if (qtd <= 10) return 'Estoque baixo'
  return 'Em estoque'
}

function statusClass(qtd: number) {
  if (qtd === 0) return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  if (qtd <= 10) return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
}

function estoqueColor(qtd: number) {
  if (qtd === 0) return 'text-error-600 dark:text-error-500'
  if (qtd <= 10) return 'text-warning-700 dark:text-warning-500'
  return 'text-heading'
}
</script>
