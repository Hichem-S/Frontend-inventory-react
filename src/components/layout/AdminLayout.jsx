import React from 'react'
import { Layout } from 'antd'
import SidebarNavigation from './SidebarNavigation'
import Header from './Header'

const { Sider, Content } = Layout

const AdminLayout = ({ children }) => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider 
        width={250} 
        style={{ 
          background: '#001529',
        }}
      >
        <SidebarNavigation />
      </Sider>
      <Layout>
        <Header />
        <Content style={{ 
          padding: '24px', 
          background: '#f0f2f5',
          minHeight: 'calc(100vh - 64px)'
        }}>
          {children}
        </Content>
      </Layout>
    </Layout>
  )
}

export default AdminLayout