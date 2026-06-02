import React, { useEffect, useState } from 'react';
import {
  Page, Layout, Card, Text, Badge, Banner, Spinner, DataTable
} from '@shopify/polaris';
import { useApi } from '../hooks/useApi';

function StatCard({ title, value, color }) {
  return (
    <div style={{
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
      flex: 1,
      minWidth: '180px',
    }}>
      <div style={{ color: '#6d7175', fontSize: '13px', marginBottom: '8px' }}>{title}</div>
      <div style={{ fontSize: '32px', fontWeight: '700', color: color || '#202223' }}>{value}</div>
    </div>
  );
}

function Dashboard() {
  const { get, loading, error } = useApi();
  const [products, setProducts] = useState([]);
  const [health, setHealth] = useState(null);

  useEffect(() => {
    get('/health').then(setHealth).catch(() => {});
    get('/products').then(setProducts).catch(() => {});
  }, []);

  const active = products.filter(p => p.status === 'active').length;
  const draft = products.filter(p => p.status === 'draft').length;
  const archived = products.filter(p => p.status === 'archived').length;

  const rows = products.slice(0, 5).map(p => [
    p.title,
    `$${p.price?.toFixed(2) ?? '0.00'}`,
    p.vendor || '—',
    <Badge tone={p.status === 'active' ? 'success' : p.status === 'draft' ? 'info' : 'warning'}>
      {p.status}
    </Badge>
  ]);

  return (
    <Page title="Dashboard">
      {error && <Banner tone="critical" title="Error">{error}</Banner>}

      <div style={{ marginBottom: '16px' }}>
        <Badge tone={health ? 'success' : 'critical'}>
          {health ? `Backend: ${health.status}` : 'Backend: Offline'}
        </Badge>
      </div>

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '24px' }}>
        <StatCard title="Total Products" value={loading ? '...' : products.length} color="#008060" />
        <StatCard title="Active" value={loading ? '...' : active} color="#008060" />
        <StatCard title="Draft" value={loading ? '...' : draft} color="#bf0711" />
        <StatCard title="Archived" value={loading ? '...' : archived} color="#6d7175" />
      </div>

      <Card>
        <div style={{ padding: '16px' }}>
          <Text variant="headingMd" as="h2">Recent Products</Text>
        </div>
        {loading ? (
          <div style={{ padding: '32px', textAlign: 'center' }}><Spinner /></div>
        ) : products.length === 0 ? (
          <div style={{ padding: '24px', color: '#6d7175' }}>No products yet. Add some from the Products page.</div>
        ) : (
          <DataTable
            columnContentTypes={['text', 'numeric', 'text', 'text']}
            headings={['Title', 'Price', 'Vendor', 'Status']}
            rows={rows}
          />
        )}
      </Card>
    </Page>
  );
}

export default Dashboard;
