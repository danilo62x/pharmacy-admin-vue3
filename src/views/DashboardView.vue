<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Dashboard — FarmaPanel</h1>
        <p class="mt-1 text-sm text-muted">
          Visão geral da farmácia nos últimos 30 dias.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <select class="h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card">
          <option>Últimos 30 dias</option>
          <option>Últimos 7 dias</option>
          <option>Este mês</option>
          <option>Este ano</option>
        </select>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" :size="16" /> Nova venda
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatsCard title="Medicamentos em Estoque" value="4.127" icon="package" accent="brand" trend="up" trend-value="3,2%" />
      <StatsCard title="Receitas Hoje" value="38" icon="forms" accent="success" trend="up" trend-value="12,5%" />
      <StatsCard title="Vendas do Mês" value="R$ 127.840" icon="dollar" accent="warning" trend="up" trend-value="8,1%" />
      <StatsCard title="Clientes Ativos" value="2.315" icon="users" accent="info" trend="down" trend-value="1,4%" />
    </div>

    <div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
      <CardComponent title="Vendas mensais" subtitle="Faturamento bruto por mês" icon="chart" class="xl:col-span-2">
        <div class="space-y-4">
          <div v-for="row in revenueChart" :key="row.label" class="flex items-center gap-4">
            <span class="w-12 text-xs font-medium text-muted">{{ row.label }}</span>
            <div class="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                class="bg-brand-500 transition-all"
                :style="{ width: row.value + '%' }"
              />
            </div>
            <span class="w-20 text-right text-sm font-medium text-heading">
              R$ {{ row.amount }}
            </span>
          </div>
        </div>
      </CardComponent>

      <CardComponent title="Categorias mais vendidas" subtitle="Top 5 — últimos 30 dias" icon="chart">
        <ul class="space-y-4">
          <li v-for="src in topCategories" :key="src.label" class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <span
                class="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold"
                :class="src.bg"
              >
                {{ src.label.charAt(0) }}
              </span>
              <div>
                <p class="text-sm font-medium text-heading">{{ src.label }}</p>
                <p class="text-xs text-muted">{{ src.qtd }} unidades</p>
              </div>
            </div>
            <span
              class="text-xs font-semibold"
              :class="src.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'"
            >
              {{ src.delta }}
            </span>
          </li>
        </ul>
      </CardComponent>
    </div>

    <CardComponent title="Últimas vendas" subtitle="Vendas recentes registradas no sistema" icon="shopping-bag">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="py-3 pr-4 font-medium">Cliente</th>
              <th class="py-3 pr-4 font-medium">Medicamento</th>
              <th class="py-3 pr-4 font-medium">Valor</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium">Data</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in recentActivity" :key="row.id" class="text-body">
              <td class="py-3 pr-4">
                <div class="flex items-center gap-3">
                  <span class="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                    {{ row.initials }}
                  </span>
                  <span class="text-heading">{{ row.name }}</span>
                </div>
              </td>
              <td class="py-3 pr-4">{{ row.product }}</td>
              <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.amount }}</td>
              <td class="py-3 pr-4">
                <span
                  :class="[
                    'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
                    statusClass(row.status),
                  ]"
                >
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.date }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import StatsCard from '@/components/ui/StatsCard.vue'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()

onMounted(() => ui.setPageTitle('Dashboard'))

const revenueChart = [
  { label: 'Jan', value: 58, amount: '98.340' },
  { label: 'Fev', value: 72, amount: '112.760' },
  { label: 'Mar', value: 65, amount: '104.500' },
  { label: 'Abr', value: 80, amount: '119.230' },
  { label: 'Mai', value: 88, amount: '127.840' },
  { label: 'Jun', value: 45, amount: '68.110' },
]

const topCategories = [
  { label: 'Antibióticos', qtd: '3.840', delta: '+6,2%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Analgésicos', qtd: '2.910', delta: '+4,8%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Vitaminas', qtd: '1.650', delta: '+11,3%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Dermocosm.', qtd: '1.120', delta: '-2,1%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
  { label: 'Genéricos', qtd: '980', delta: '+1,5%', bg: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
]

const recentActivity = [
  { id: 1, name: 'Ana Paula Ferreira', initials: 'AF', product: 'Amoxicilina 500mg', amount: '42,90', status: 'Concluída', date: 'Hoje, 10:14' },
  { id: 2, name: 'Carlos Eduardo Lima', initials: 'CL', product: 'Dipirona 1g (cx.20)', amount: '18,50', status: 'Concluída', date: 'Hoje, 09:37' },
  { id: 3, name: 'Mariana Oliveira', initials: 'MO', product: 'Losartana 50mg', amount: '31,20', status: 'Pendente', date: 'Hoje, 09:05' },
  { id: 4, name: 'Roberto Santos', initials: 'RS', product: 'Insulina NPH 100UI', amount: '89,00', status: 'Concluída', date: 'Ontem, 17:52' },
  { id: 5, name: 'Fernanda Costa', initials: 'FC', product: 'Vitamina D 2000UI', amount: '54,90', status: 'Cancelada', date: 'Ontem, 15:33' },
]

function statusClass(status: string) {
  if (status === 'Concluída') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Pendente') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
