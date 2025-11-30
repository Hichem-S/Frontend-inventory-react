import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card, Descriptions, Tag, Button, Space, Spin, Alert, Tabs, Row, Col } from 'antd'
import { ArrowLeftOutlined, EditOutlined } from '@ant-design/icons'
import { equipmentApi } from '../../services/equipmentApi'

const { TabPane } = Tabs

const EquipmentDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [equipment, setEquipment] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        setLoading(true)
        const data = await equipmentApi.getEquipmentById(id)
        setEquipment(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchEquipment()
    }
  }, [id])

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    )
  }

  if (error) {
    return (
      <Alert
        message="Erreur"
        description={error}
        type="error"
        showIcon
        action={
          <Button size="small" onClick={() => navigate('/admin/equipment')}>
            Retour à la liste
          </Button>
        }
      />
    )
  }

  if (!equipment) {
    return (
      <Alert
        message="Équipement non trouvé"
        type="warning"
        showIcon
        action={
          <Button size="small" onClick={() => navigate('/admin/equipment')}>
            Retour à la liste
          </Button>
        }
      />
    )
  }

  const statusConfig = {
    available: { color: 'green', text: 'Disponible' },
    'in-use': { color: 'blue', text: 'En usage' },
    maintenance: { color: 'orange', text: 'Maintenance' },
    'out-of-service': { color: 'red', text: 'Hors service' },
    reserved: { color: 'purple', text: 'Réservé' },
    lost: { color: 'default', text: 'Perdu' }
  }

  const conditionConfig = {
    excellent: { color: 'green', text: 'Excellent' },
    good: { color: 'blue', text: 'Bon' },
    fair: { color: 'orange', text: 'Correct' },
    poor: { color: 'red', text: 'Mauvais' },
    critical: { color: 'red', text: 'Critique' }
  }

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Button 
          icon={<ArrowLeftOutlined />} 
          onClick={() => navigate('/admin/equipment')}
          style={{ marginRight: 8 }}
        >
          Retour
        </Button>
        <Button 
          type="primary" 
          icon={<EditOutlined />}
          onClick={() => navigate(`/admin/equipment/edit/${equipment._id}`)}
        >
          Modifier
        </Button>
      </div>

      <Card>
        <Descriptions 
          title="Informations de l'Équipement" 
          bordered 
          column={2}
          extra={<Tag color={statusConfig[equipment.status]?.color || 'default'}>
            {statusConfig[equipment.status]?.text}
          </Tag>}
        >
          <Descriptions.Item label="Nom">{equipment.name}</Descriptions.Item>
          <Descriptions.Item label="Modèle">{equipment.model}</Descriptions.Item>
          <Descriptions.Item label="Numéro de série">{equipment.serialNumber}</Descriptions.Item>
          <Descriptions.Item label="Catégorie">{equipment.category}</Descriptions.Item>
          <Descriptions.Item label="Fabricant">{equipment.specifications?.manufacturer}</Descriptions.Item>
          <Descriptions.Item label="Condition">
            <Tag color={conditionConfig[equipment.condition]?.color || 'default'}>
              {conditionConfig[equipment.condition]?.text}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="Localisation" span={2}>
            {equipment.location?.specificLocation || 'Non spécifié'}
          </Descriptions.Item>
          <Descriptions.Item label="Statut de possession">{equipment.ownership}</Descriptions.Item>
          <Descriptions.Item label="Prix d'achat">
            {equipment.purchaseInfo?.purchasePrice ? `TND${equipment.purchaseInfo.purchasePrice}` : 'Non spécifié'}
          </Descriptions.Item>
          <Descriptions.Item label="Date d'achat">
            {equipment.purchaseInfo?.purchaseDate ? new Date(equipment.purchaseInfo.purchaseDate).toLocaleDateString() : 'Non spécifié'}
          </Descriptions.Item>
          <Descriptions.Item label="Fournisseur">
            {equipment.purchaseInfo?.vendor?.name || 'Non spécifié'}
          </Descriptions.Item>
          <Descriptions.Item label="Notes" span={2}>
            {equipment.notes || 'Aucune note'}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <Tabs defaultActiveKey="specs" style={{ marginTop: 16 }}>
        <TabPane tab="Spécifications" key="specs">
          <Card>
            <Descriptions bordered column={2}>
              <Descriptions.Item label="Année du modèle">{equipment.specifications?.modelYear || 'Non spécifié'}</Descriptions.Item>
              <Descriptions.Item label="Poids">{equipment.specifications?.weight ? `${equipment.specifications.weight} kg` : 'Non spécifié'}</Descriptions.Item>
              <Descriptions.Item label="Dimensions">
                {equipment.specifications?.dimensions ? 
                  `${equipment.specifications.dimensions.length} x ${equipment.specifications.dimensions.width} x ${equipment.specifications.dimensions.height} ${equipment.specifications.dimensions.unit}` 
                  : 'Non spécifié'
                }
              </Descriptions.Item>
              <Descriptions.Item label="Exigences d'alimentation">{equipment.specifications?.powerRequirements || 'Non spécifié'}</Descriptions.Item>
              <Descriptions.Item label="Température de fonctionnement">{equipment.specifications?.operatingTemperature || 'Non spécifié'}</Descriptions.Item>
              <Descriptions.Item label="Capacité">{equipment.specifications?.capacity || 'Non spécifié'}</Descriptions.Item>
            </Descriptions>
          </Card>
        </TabPane>

        <TabPane tab="Maintenance" key="maintenance">
          <Card>
            {equipment.maintenance?.maintenanceHistory?.length > 0 ? (
              <ul>
                {equipment.maintenance.maintenanceHistory.map((record, index) => (
                  <li key={index}>
                    <strong>{new Date(record.date).toLocaleDateString()}</strong> - {record.type} - {record.description}
                  </li>
                ))}
              </ul>
            ) : (
              <p>Aucun historique de maintenance.</p>
            )}
          </Card>
        </TabPane>

        <TabPane tab="Utilisation" key="usage">
          <Card>
            <Descriptions bordered column={1}>
              <Descriptions.Item label="Heures d'utilisation totales">
                {equipment.usage?.totalOperatingHours || 0} heures
              </Descriptions.Item>
              <Descriptions.Item label="Dernière utilisation">
                {equipment.usage?.lastUsed ? new Date(equipment.usage.lastUsed).toLocaleDateString() : 'Jamais utilisé'}
              </Descriptions.Item>
              <Descriptions.Item label="Nombre d'utilisations">
                {equipment.usage?.usageCount || 0}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </TabPane>

        <TabPane tab="Sécurité" key="safety">
          <Card>
            <Descriptions bordered column={1}>
              <Descriptions.Item label="Statut d'inspection">
                {equipment.safety?.inspectionStatus || 'Non spécifié'}
              </Descriptions.Item>
              <Descriptions.Item label="Dernière inspection">
                {equipment.safety?.lastInspectionDate ? new Date(equipment.safety.lastInspectionDate).toLocaleDateString() : 'Non spécifié'}
              </Descriptions.Item>
              <Descriptions.Item label="Prochaine inspection">
                {equipment.safety?.nextInspectionDate ? new Date(equipment.safety.nextInspectionDate).toLocaleDateString() : 'Non spécifié'}
              </Descriptions.Item>
              <Descriptions.Item label="Notes de sécurité">
                {equipment.safety?.safetyNotes || 'Aucune note'}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </TabPane>
      </Tabs>
    </div>
  )
}

export default EquipmentDetail