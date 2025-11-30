import React from 'react'
import { Menu } from 'antd'
import { 
  DashboardOutlined, 
  LaptopOutlined, 
  InboxOutlined, 
  ShoppingCartOutlined,
  ToolOutlined,
  BarChartOutlined,
  SettingOutlined 
} from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router-dom'

const SidebarNavigation = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    {
      key: '/admin/dashboard',
      icon: <DashboardOutlined />,
      label: 'Tableau de Bord',
    },
    {
      key: '/admin/equipment',
      icon: <LaptopOutlined />,
      label: 'Gestion des Équipements',
    },
    {
      key: '/admin/stock',
      icon: <InboxOutlined />,
      label: 'Gestion de Stock',
    },
    {
      key: '/admin/checkout',
      icon: <ShoppingCartOutlined />,
      label: 'Prêts & Retours',
    },
    {
      key: '/admin/maintenance',
      icon: <ToolOutlined />,
      label: 'Maintenance',
    },
    {
      key: '/admin/reports',
      icon: <BarChartOutlined />,
      label: 'Rapports',
    },
    {
      key: '/admin/settings',
      icon: <SettingOutlined />,
      label: 'Paramètres',
    },
  ]

  const handleMenuClick = ({ key }) => {
    navigate(key)
  }

  return (
    <div style={{ paddingTop: '16px' }}>
      <div style={{ 
        padding: '0 24px 16px', 
        marginBottom: '16px',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <h3 style={{ 
          margin: 0, 
          color: 'white',
          fontSize: '18px',
          fontWeight: '600'
        }}>
          Inventaire Intelligent
        </h3>
        <p style={{ 
          margin: '4px 0 0', 
          color: 'rgba(255,255,255,0.7)',
          fontSize: '12px'
        }}>
          Admin Dashboard
        </p>
      </div>
      
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={handleMenuClick}
        style={{ 
          background: 'transparent',
          border: 'none',
          color: 'white'
        }}
        theme="dark"
      />
    </div>
  )
}

export default SidebarNavigation