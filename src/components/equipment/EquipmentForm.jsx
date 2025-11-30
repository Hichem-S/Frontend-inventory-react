import React, { useEffect } from 'react'
import { Modal, Form, Input, InputNumber, Select, DatePicker, Button, Space, message } from 'antd'
import { useDispatch } from 'react-redux'
import { createEquipment, updateEquipment } from '../../store/slices/equipmentSlice'
import moment from 'moment'

const { Option } = Select
const { TextArea } = Input

const EquipmentForm = ({ visible, onCancel, editingEquipment }) => {
  const [form] = Form.useForm()
  const dispatch = useDispatch()

  const isEditing = !!editingEquipment

  useEffect(() => {
    if (visible && editingEquipment) {
      // Transform backend data to form format
      form.setFieldsValue({
        name: editingEquipment.name,
        model: editingEquipment.model,
        serialNumber: editingEquipment.serialNumber,
        category: editingEquipment.category,
        status: editingEquipment.status,
        condition: editingEquipment.condition,
        manufacturer: editingEquipment.specifications?.manufacturer,
        location: editingEquipment.location?.specificLocation,
        purchaseDate: editingEquipment.purchaseInfo?.purchaseDate ? moment(editingEquipment.purchaseInfo.purchaseDate) : null,
        purchasePrice: editingEquipment.purchaseInfo?.purchasePrice,
        vendorName: editingEquipment.purchaseInfo?.vendor?.name,
        notes: editingEquipment.notes
      })
    } else if (visible) {
      form.resetFields()
    }
  }, [visible, editingEquipment, form])

  const handleSubmit = async (values) => {
    try {
      const equipmentData = {
        name: values.name,
        model: values.model,
        serialNumber: values.serialNumber,
        category: values.category,
        status: values.status,
        condition: values.condition,
        manufacturer: values.manufacturer,
        location: values.location,
        purchaseDate: values.purchaseDate ? values.purchaseDate.format('YYYY-MM-DD') : null,
        purchasePrice: values.purchasePrice,
        vendorName: values.vendorName,
        notes: values.notes
      }

      if (isEditing) {
        await dispatch(updateEquipment({
          id: editingEquipment._id,
          equipmentData
        })).unwrap()
        message.success('Équipement modifié avec succès')
      } else {
        await dispatch(createEquipment(equipmentData)).unwrap()
        message.success('Équipement créé avec succès')
      }

      form.resetFields()
      onCancel()
    } catch (error) {
      message.error(error.message || 'Erreur lors de la sauvegarde')
    }
  }

  const handleCancel = () => {
    form.resetFields()
    onCancel()
  }

  return (
    <Modal
      title={isEditing ? "Modifier l'Équipement" : "Ajouter un Équipement"}
      open={visible}
      onCancel={handleCancel}
      footer={null}
      width={700}
      
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Form.Item
            name="name"
            label="Nom de l'équipement"
            rules={[{ required: true, message: 'Le nom est requis' }]}
          >
            <Input placeholder="ex: PC Dell OptiPlex" />
          </Form.Item>

          <Form.Item
            name="model"
            label="Modèle"
            rules={[{ required: true, message: 'Le modèle est requis' }]}
          >
            <Input placeholder="ex: OptiPlex 7090" />
          </Form.Item>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Form.Item
            name="serialNumber"
            label="Numéro de série"
            rules={[{ required: true, message: 'Le numéro de série est requis' }]}
          >
            <Input placeholder="ex: SN123456789" />
          </Form.Item>

          <Form.Item
            name="category"
            label="Catégorie"
            rules={[{ required: true, message: 'La catégorie est requise' }]}
          >
            <Select placeholder="Sélectionner une catégorie">
              <Option value="computers">Ordinateurs</Option>
              <Option value="networking">Réseau</Option>
              <Option value="lab-equipment">Équipement de laboratoire</Option>
              <Option value="medical">Médical</Option>
              <Option value="office-equipment">Bureau</Option>
              <Option value="electronics">Électronique</Option>
              <Option value="other">Autre</Option>
            </Select>
          </Form.Item>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Form.Item
            name="status"
            label="Statut"
            rules={[{ required: true, message: 'Le statut est requis' }]}
          >
            <Select placeholder="Sélectionner un statut">
              <Option value="available">Disponible</Option>
              <Option value="in-use">En usage</Option>
              <Option value="maintenance">Maintenance</Option>
              <Option value="out-of-service">Hors service</Option>
              <Option value="reserved">Réservé</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="condition"
            label="Condition"
            rules={[{ required: true, message: 'La condition est requise' }]}
          >
            <Select placeholder="Sélectionner la condition">
              <Option value="excellent">Excellent</Option>
              <Option value="good">Bon</Option>
              <Option value="fair">Correct</Option>
              <Option value="poor">Mauvais</Option>
              <Option value="critical">Critique</Option>
            </Select>
          </Form.Item>
        </div>

        <Form.Item
          name="manufacturer"
          label="Fabricant"
          rules={[{ required: true, message: 'Le fabricant est requis' }]}
        >
          <Input placeholder="ex: Dell, HP, Lenovo" />
        </Form.Item>

        <Form.Item
          name="location"
          label="Localisation"
        >
          <Input placeholder="ex: Salle A101, Bureau Finance" />
        </Form.Item>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Form.Item
            name="purchaseDate"
            label="Date d'achat"
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="purchasePrice"
            label="Prix d'achat (TND)"
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="0.00"
              min={0}
              step={0.01}
              formatter={value => `TND ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={value => value.replace(/TND\s?|(,*)/g, '')}
            />
          </Form.Item>
        </div>

        <Form.Item
          name="vendorName"
          label="Fournisseur"
        >
          <Input placeholder="ex: Dell France, Amazon Business" />
        </Form.Item>

        <Form.Item
          name="notes"
          label="Notes"
        >
          <TextArea
            rows={3}
            placeholder="Informations supplémentaires, remarques, etc."
          />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
          <Space>
            <Button onClick={handleCancel}>
              Annuler
            </Button>
            <Button type="primary" htmlType="submit">
              {isEditing ? 'Modifier' : 'Ajouter'}
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default EquipmentForm