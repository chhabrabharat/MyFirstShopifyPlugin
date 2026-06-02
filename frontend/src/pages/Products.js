import React, { useEffect, useState } from 'react';
import {
  Page, Card, Button, TextField, Select, Banner, Badge,
  DataTable, Modal, Text, Spinner, FormLayout
} from '@shopify/polaris';
import { useApi } from '../hooks/useApi';

const emptyForm = { title: '', description: '', price: '', vendor: '', status: 'draft' };

function Products() {
  const { get, post, put, del, loading, error } = useApi();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [success, setSuccess] = useState('');

  const load = () => get('/products').then(setProducts).catch(() => {});

  useEffect(() => { load(); }, []);

  const openNew = () => { setForm(emptyForm); setEditingId(null); setModalOpen(true); };
  const openEdit = (p) => { setForm({ ...p, price: String(p.price) }); setEditingId(p.id); setModalOpen(true); };

  const handleSubmit = async () => {
    const payload = { ...form, price: parseFloat(form.price) };
    if (editingId) {
      await put(`/products/${editingId}`, payload);
      setSuccess('Product updated.');
    } else {
      await post('/products', payload);
      setSuccess('Product created.');
    }
    setModalOpen(false);
    load();
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleDelete = async () => {
    await del(`/products/${deleteId}`);
    setDeleteId(null);
    setSuccess('Product deleted.');
    load();
    setTimeout(() => setSuccess(''), 3000);
  };

  const rows = products.map(p => [
    p.title,
    `$${p.price?.toFixed(2) ?? '0.00'}`,
    p.vendor || '—',
    <Badge tone={p.status === 'active' ? 'success' : p.status === 'draft' ? 'info' : 'warning'}>{p.status}</Badge>,
    <div style={{ display: 'flex', gap: '8px' }}>
      <Button size="slim" onClick={() => openEdit(p)}>Edit</Button>
      <Button size="slim" tone="critical" onClick={() => setDeleteId(p.id)}>Delete</Button>
    </div>
  ]);

  return (
    <Page
      title="Products"
      primaryAction={{ content: 'Add Product', onAction: openNew }}
    >
      {error && <Banner tone="critical" title="Error" onDismiss={() => {}}>{error}</Banner>}
      {success && <Banner tone="success" onDismiss={() => setSuccess('')}>{success}</Banner>}

      <Card>
        {loading ? (
          <div style={{ padding: '32px', textAlign: 'center' }}><Spinner /></div>
        ) : products.length === 0 ? (
          <div style={{ padding: '24px', color: '#6d7175' }}>
            No products yet. Click "Add Product" to create your first one.
          </div>
        ) : (
          <DataTable
            columnContentTypes={['text', 'numeric', 'text', 'text', 'text']}
            headings={['Title', 'Price', 'Vendor', 'Status', 'Actions']}
            rows={rows}
          />
        )}
      </Card>

      {/* Add / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Product' : 'Add Product'}
        primaryAction={{ content: 'Save', onAction: handleSubmit }}
        secondaryActions={[{ content: 'Cancel', onAction: () => setModalOpen(false) }]}
      >
        <Modal.Section>
          <FormLayout>
            <TextField
              label="Title"
              value={form.title}
              onChange={v => setForm(f => ({ ...f, title: v }))}
              autoComplete="off"
            />
            <TextField
              label="Description"
              value={form.description}
              onChange={v => setForm(f => ({ ...f, description: v }))}
              multiline={3}
              autoComplete="off"
            />
            <TextField
              label="Price"
              type="number"
              value={form.price}
              onChange={v => setForm(f => ({ ...f, price: v }))}
              prefix="$"
              autoComplete="off"
            />
            <TextField
              label="Vendor"
              value={form.vendor}
              onChange={v => setForm(f => ({ ...f, vendor: v }))}
              autoComplete="off"
            />
            <Select
              label="Status"
              options={[
                { label: 'Draft', value: 'draft' },
                { label: 'Active', value: 'active' },
                { label: 'Archived', value: 'archived' },
              ]}
              value={form.status}
              onChange={v => setForm(f => ({ ...f, status: v }))}
            />
          </FormLayout>
        </Modal.Section>
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        title="Delete Product"
        primaryAction={{ content: 'Delete', tone: 'critical', onAction: handleDelete }}
        secondaryActions={[{ content: 'Cancel', onAction: () => setDeleteId(null) }]}
      >
        <Modal.Section>
          <Text>Are you sure you want to delete this product? This cannot be undone.</Text>
        </Modal.Section>
      </Modal>
    </Page>
  );
}

export default Products;
