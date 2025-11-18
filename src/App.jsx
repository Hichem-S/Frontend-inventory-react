import React, { useState } from 'react';
import './App.css';

// PC class equivalent
class PC {
  constructor(id, brand, model, processor, ram, storage, status, price, purchaseDate) {
    this.id = id;
    this.brand = brand;
    this.model = model;
    this.processor = processor;
    this.ram = ram;
    this.storage = storage;
    this.status = status;
    this.price = price;
    this.purchaseDate = purchaseDate;
  }
}

const PCInventoryApp = () => {
  return <DashboardScreen />;
};

const DashboardScreen = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [pcs, setPcs] = useState([
    new PC(
      'PC001',
      'Dell',
      'OptiPlex 7090',
      'Intel i7-11700',
      '16GB',
      '512GB SSD',
      'In Stock',
      1200,
      new Date(2024, 0, 15)
    ),
    new PC(
      'PC002',
      'HP',
      'EliteDesk 800',
      'Intel i5-11500',
      '8GB',
      '256GB SSD',
      'In Use',
      900,
      new Date(2024, 1, 20)
    ),
    new PC(
      'PC003',
      'Lenovo',
      'ThinkCentre M90',
      'Intel i7-10700',
      '32GB',
      '1TB SSD',
      'In Stock',
      1500,
      new Date(2024, 2, 10)
    ),
    new PC(
      'PC004',
      'ASUS',
      'ROG Strix',
      'AMD Ryzen 9 5900X',
      '64GB',
      '2TB NVMe SSD',
      'In Use',
      2500,
      new Date(2024, 3, 5)
    ),
  ]);

  const MenuItem = ({ icon, title, index }) => {
    const isSelected = selectedIndex === index;
    return (
      <div 
        className={`menu-item ${isSelected ? 'selected' : ''}`}
        onClick={() => setSelectedIndex(index)}
      >
        <span className="material-icons">{icon}</span>
        <span>{title}</span>
      </div>
    );
  };

  const StatCard = ({ title, value, icon, color }) => (
    <div className="stat-card">
      <div className="stat-icon" style={{ backgroundColor: `${color}20` }}>
        <span className="material-icons" style={{ color }}>{icon}</span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-title">{title}</div>
    </div>
  );

  const LegendItem = ({ label, color, value }) => (
    <div className="legend-item">
      <div className="legend-color" style={{ backgroundColor: color }}></div>
      <span>{label}: {value}</span>
    </div>
  );

  const PCStatusChart = ({ inStock, inUse }) => {
    const total = inStock + inUse;
    const inStockPercent = (inStock / total) * 100;
    const inUsePercent = (inUse / total) * 100;

    return (
      <div className="chart-container">
        <div className="chart-title">PC Status Distribution</div>
        <div className="pie-chart">
          <div className="pie-chart-visual">
            <div 
              className="pie-segment in-stock"
              style={{ '--percentage': inStockPercent }}
            ></div>
            <div 
              className="pie-segment in-use"
              style={{ '--percentage': inUsePercent }}
            ></div>
            <div className="pie-center">
              <div className="center-value">{total}</div>
              <div className="center-label">Total PCs</div>
            </div>
          </div>
        </div>
        <div className="chart-legend">
          <LegendItem label="In Stock" color="#4CAF50" value={inStock} />
          <LegendItem label="In Use" color="#FF9800" value={inUse} />
        </div>
      </div>
    );
  };

  const RecentPCsList = ({ pcs }) => (
    <div className="recent-pcs">
      <div className="section-title">Recent PCs</div>
      <div className="pcs-list">
        {pcs.map(pc => (
          <div key={pc.id} className="pc-item">
            <div className="pc-icon">
              <span className="material-icons">computer</span>
            </div>
            <div className="pc-info">
              <div className="pc-name">{pc.brand} {pc.model}</div>
              <div className="pc-specs">{pc.processor} | {pc.ram} | {pc.storage}</div>
            </div>
            <div className={`pc-status ${pc.status === 'In Stock' ? 'in-stock' : 'in-use'}`}>
              {pc.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const BrandDistribution = ({ pcs }) => {
    const brandCount = pcs.reduce((acc, pc) => {
      acc[pc.brand] = (acc[pc.brand] || 0) + 1;
      return acc;
    }, {});

    return (
      <div className="brand-distribution">
        <div className="section-title">PCs by Brand</div>
        <div className="brand-bars">
          {Object.entries(brandCount).map(([brand, count]) => (
            <div key={brand} className="brand-bar">
              <div className="brand-name">{brand}</div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${(count / pcs.length) * 100}%` }}
                ></div>
              </div>
              <div className="brand-count">{count}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const buildDashboard = () => {
    const totalPCs = pcs.length;
    const inStock = pcs.filter(pc => pc.status === 'In Stock').length;
    const inUse = pcs.filter(pc => pc.status === 'In Use').length;
    const totalValue = pcs.reduce((sum, pc) => sum + pc.price, 0);

    return (
      <div className="dashboard">
        <div className="dashboard-header">
          <div className="header-left">
            <h1>Dashboard</h1>
            <h2>PC Inventory Management</h2>
          </div>
          <div className="header-year">2024</div>
        </div>
        
        <div className="welcome-message">Welcome Admin!</div>
        
        <div className="overview-section">
          <h3>Overview</h3>
          <div className="stats-grid">
            <StatCard title="Total PCs" value={totalPCs} icon="computer" color="#2196F3" />
            <StatCard title="In Stock" value={inStock} icon="inventory" color="#4CAF50" />
            <StatCard title="In Use" value={inUse} icon="person_outline" color="#FF9800" />
            <StatCard title="Total Value" value={`$${totalValue.toFixed(0)}`} icon="attach_money" color="#9C27B0" />
          </div>
        </div>

        <div className="charts-section">
          <div className="charts-grid">
            <PCStatusChart inStock={inStock} inUse={inUse} />
            <RecentPCsList pcs={pcs} />
          </div>
        </div>

        <BrandDistribution pcs={pcs} />
      </div>
    );
  };

  const AddPCDialog = ({ onClose, onAdd }) => {
    const [formData, setFormData] = useState({
      id: '',
      brand: '',
      model: '',
      processor: '',
      ram: '',
      storage: '',
      price: '',
      status: 'In Stock'
    });

    const handleSubmit = () => {
      if (formData.id && formData.brand) {
        onAdd(new PC(
          formData.id,
          formData.brand,
          formData.model,
          formData.processor,
          formData.ram,
          formData.storage,
          formData.status,
          parseFloat(formData.price) || 0,
          new Date()
        ));
        onClose();
      }
    };

    return (
      <div className="dialog-overlay">
        <div className="dialog">
          <h2>Add New PC</h2>
          <div className="form-grid">
            <input
              type="text"
              placeholder="ID"
              value={formData.id}
              onChange={e => setFormData({...formData, id: e.target.value})}
            />
            <input
              type="text"
              placeholder="Brand"
              value={formData.brand}
              onChange={e => setFormData({...formData, brand: e.target.value})}
            />
            <input
              type="text"
              placeholder="Model"
              value={formData.model}
              onChange={e => setFormData({...formData, model: e.target.value})}
            />
            <input
              type="text"
              placeholder="Processor"
              value={formData.processor}
              onChange={e => setFormData({...formData, processor: e.target.value})}
            />
            <input
              type="text"
              placeholder="RAM"
              value={formData.ram}
              onChange={e => setFormData({...formData, ram: e.target.value})}
            />
            <input
              type="text"
              placeholder="Storage"
              value={formData.storage}
              onChange={e => setFormData({...formData, storage: e.target.value})}
            />
            <input
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={e => setFormData({...formData, price: e.target.value})}
            />
            <select
              value={formData.status}
              onChange={e => setFormData({...formData, status: e.target.value})}
            >
              <option value="In Stock">In Stock</option>
              <option value="In Use">In Use</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>
          <div className="dialog-actions">
            <button onClick={onClose}>Cancel</button>
            <button onClick={handleSubmit}>Add</button>
          </div>
        </div>
      </div>
    );
  };

  const buildInventory = () => {
    const [showAddDialog, setShowAddDialog] = useState(false);

    const handleAddPC = (newPC) => {
      setPcs([...pcs, newPC]);
    };

    const handleDeletePC = (pc) => {
      if (window.confirm(`Are you sure you want to delete ${pc.brand} ${pc.model}?`)) {
        setPcs(pcs.filter(p => p.id !== pc.id));
      }
    };

    return (
      <div className="inventory">
        <div className="inventory-header">
          <h1>PC Inventory</h1>
          <button 
            className="add-button"
            onClick={() => setShowAddDialog(true)}
          >
            <span className="material-icons">add</span>
            Add New PC
          </button>
        </div>

        <div className="table-container">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Brand</th>
                <th>Model</th>
                <th>Processor</th>
                <th>RAM</th>
                <th>Storage</th>
                <th>Status</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pcs.map(pc => (
                <tr key={pc.id}>
                  <td>{pc.id}</td>
                  <td>{pc.brand}</td>
                  <td>{pc.model}</td>
                  <td>{pc.processor}</td>
                  <td>{pc.ram}</td>
                  <td>{pc.storage}</td>
                  <td>
                    <span className={`status-badge ${pc.status === 'In Stock' ? 'in-stock' : 'in-use'}`}>
                      {pc.status}
                    </span>
                  </td>
                  <td>${pc.price.toFixed(0)}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="edit-btn">
                        <span className="material-icons">edit</span>
                      </button>
                      <button 
                        className="delete-btn"
                        onClick={() => handleDeletePC(pc)}
                      >
                        <span className="material-icons">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showAddDialog && (
          <AddPCDialog 
            onClose={() => setShowAddDialog(false)}
            onAdd={handleAddPC}
          />
        )}
      </div>
    );
  };

  return (
    <div className="app">
      <div className="sidebar">
        <div className="user-info">
          <div className="user-avatar">
            <span className="material-icons">person</span>
          </div>
          <div className="user-name">Admin User</div>
        </div>
        
        <div className="menu">
          <MenuItem icon="dashboard" title="Dashboard" index={0} />
          <MenuItem icon="computer" title="Inventory" index={1} />
          <MenuItem icon="shopping_cart" title="Orders" index={2} />
          <MenuItem icon="shopping_bag" title="Purchase" index={3} />
          <MenuItem icon="bar_chart" title="Reporting" index={4} />
          <MenuItem icon="support_agent" title="Support" index={5} />
          <MenuItem icon="settings" title="Settings" index={6} />
        </div>
        
        <div className="menu-bottom">
          <MenuItem icon="logout" title="Logout" index={7} />
        </div>
      </div>

      <div className="main-content">
        {selectedIndex === 0 && buildDashboard()}
        {selectedIndex === 1 && buildInventory()}
        {selectedIndex > 1 && (
          <div className="coming-soon">
            Feature Coming Soon
          </div>
        )}
      </div>
    </div>
  );
};

export default PCInventoryApp;