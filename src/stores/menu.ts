import { defineStore } from 'pinia'

export interface MenuItem {
  label: string
  icon: string
  href?: string
  action?: string
  children?: MenuItem[]
  badge?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const useMenuStore = defineStore('menu', () => {
  const sections: MenuSection[] = [
    {
      title: 'Menu',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
      ],
    },
    {
      title: 'Farmácia',
      items: [
        { label: 'Medicamentos', icon: 'pill', href: '/medicamentos' },
        { label: 'Receitas', icon: 'clipboard', href: '/receitas' },
        { label: 'Vendas', icon: 'shopping-bag', href: '/vendas' },
        { label: 'Clientes', icon: 'users', href: '/clientes' },
        { label: 'Fornecedores', icon: 'truck', href: '/fornecedores' },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: '/profile' },
        { label: 'Configurações', icon: 'settings', href: '/settings' },
      ],
    },
  ]

  const footerItems: MenuItem[] = [{ label: 'Sair', icon: 'logout', action: 'logout' }]

  return { sections, footerItems }
})
