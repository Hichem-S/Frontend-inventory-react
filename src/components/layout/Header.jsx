import React from 'react'
import { Layout, Avatar, Dropdown, Space, Badge, Button } from 'antd'
import { 
  BellOutlined, 
  UserOutlined, 
  LogoutOutlined,
  SettingOutlined 
} from '@ant-design/icons'

const { Header: AntHeader } = Layout

const Header = () => {
  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profil',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Paramètres',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Déconnexion',
      danger: true,
    },
  ]

  return (
    <AntHeader style={{ 
      background: '#fff',
      padding: '0 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 1px 4px rgba(0,21,41,0.08)',
      borderBottom: '1px solid #f0f0f0'
    }}>
      <div>
        <h1 style={{ 
          margin: 0, 
          fontSize: '20px',
          fontWeight: '600',
          color: 'rgba(0,0,0,0.85)'
        }}>
          Tableau de Bord
        </h1>
      </div>
      
      <Space size="middle">
        <Badge count={5} size="small">
          <Button 
            type="text" 
            icon={<BellOutlined />} 
            style={{ border: 'none' }}
          />
        </Badge>
        
        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
          <Space style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: '6px' }}>
            <Avatar size="default" icon={<UserOutlined />} />
            <span style={{ color: 'rgba(0,0,0,0.85)' }}>Admin</span>
          </Space>
        </Dropdown>
      </Space>
    </AntHeader>
  )
}

export default Header