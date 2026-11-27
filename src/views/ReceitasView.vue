<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Receitas</h1>
        <p class="mt-1 text-sm text-muted">
          Controle e validação de receitas médicas e odontológicas.
        </p>
      </div>
      <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
        <IconBase name="plus" :size="16" /> Registrar receita
      </button>
    </div>

    <CardComponent title="Receitas Médicas" subtitle="Filtre por status ou tipo de receituário" icon="clipboard">
      <template #toolbar>
        <div class="flex flex-wrap items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar paciente ou CRM..."
              class="h-9 w-48 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos os status</option>
            <option value="Aguardando">Aguardando</option>
            <option value="Validada">Validada</option>
            <option value="Dispensada">Dispensada</option>
            <option value="Recusada">Recusada</option>
          </select>
          <select
            v-model="tipoFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos os tipos</option>
            <option value="Comum">Comum</option>
            <option value="Controlado">Controlado</option>
            <option value="Antimicrobiano">Antimicrobiano</option>
          </select>
        </div>
      </template>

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
              <th class="py-3 pr-4 font-medium">Nº Receita</th>
              <th class="py-3 pr-4 font-medium">Paciente</th>
              <th class="py-3 pr-4 font-medium">Médico / CRM</th>
              <th class="py-3 pr-4 font-medium">Medicamento</th>
              <th class="py-3 pr-4 font-medium">Tipo</th>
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
              <td class="py-3 pr-4 font-mono text-xs text-muted">#{{ row.id.padStart(5, '0') }}</td>
              <td class="py-3 pr-4 font-medium text-heading">{{ row.paciente }}</td>
              <td class="py-3 pr-4">
                <p class="text-heading">{{ row.medico }}</p>
                <p class="text-xs text-muted">CRM {{ row.crm }}</p>
              </td>
              <td class="py-3 pr-4">{{ row.medicamento }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', tipoClass(row.tipo)]">
                  {{ row.tipo }}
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
                    <IconBase name="check" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15">
                    <IconBase name="x" :size="16" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="9" class="py-8 text-center text-sm text-muted">
                Nenhuma receita encontrada.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} receitas</span>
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
onMounted(() => ui.setPageTitle('Receitas'))

interface Receita {
  id: string
  paciente: string
  medico: string
  crm: string
  medicamento: string
  tipo: string
  status: string
  data: string
}

const rows: Receita[] = [
  { id: '4821', paciente: 'Ana Paula Ferreira', medico: 'Dr. Ricardo Neves', crm: 'SP-84321', medicamento: 'Amoxicilina 500mg', tipo: 'Antimicrobiano', status: 'Aguardando', data: '28/06/2026' },
  { id: '4820', paciente: 'Carlos Eduardo Lima', medico: 'Dra. Priscila Faria', crm: 'RJ-61027', medicamento: 'Clonazepam 2mg', tipo: 'Controlado', status: 'Validada', data: '28/06/2026' },
  { id: '4819', paciente: 'Mariana Oliveira', medico: 'Dr. André Souza', crm: 'MG-35910', medicamento: 'Losartana 50mg', tipo: 'Comum', status: 'Dispensada', data: '27/06/2026' },
  { id: '4818', paciente: 'Roberto Santos', medico: 'Dra. Camila Torres', crm: 'SP-72654', medicamento: 'Insulina NPH 100UI', tipo: 'Controlado', status: 'Dispensada', data: '27/06/2026' },
  { id: '4817', paciente: 'Fernanda Costa', medico: 'Dr. Paulo Mendes', crm: 'SP-90113', medicamento: 'Azitromicina 500mg', tipo: 'Antimicrobiano', status: 'Recusada', data: '26/06/2026' },
  { id: '4816', paciente: 'João Ribeiro', medico: 'Dr. Ricardo Neves', crm: 'SP-84321', medicamento: 'Omeprazol 20mg', tipo: 'Comum', status: 'Dispensada', data: '26/06/2026' },
  { id: '4815', paciente: 'Silvia Monteiro', medico: 'Dra. Luísa Alves', crm: 'RS-44018', medicamento: 'Alprazolam 0,5mg', tipo: 'Controlado', status: 'Aguardando', data: '25/06/2026' },
  { id: '4814', paciente: 'Marcos Andrade', medico: 'Dr. Paulo Mendes', crm: 'SP-90113', medicamento: 'Amoxicilina 875mg', tipo: 'Antimicrobiano', status: 'Validada', data: '25/06/2026' },
]

const search = ref('')
const statusFilter = ref('')
const tipoFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value) {
      const s = search.value.toLowerCase()
      if (!r.paciente.toLowerCase().includes(s) && !r.crm.toLowerCase().includes(s)) return false
    }
    if (statusFilter.value && r.status !== statusFilter.value) return false
    if (tipoFilter.value && r.tipo !== tipoFilter.value) return false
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
  if (status === 'Dispensada') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Aguardando') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  if (status === 'Validada') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

function tipoClass(tipo: string) {
  if (tipo === 'Comum') return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
  if (tipo === 'Antimicrobiano') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
