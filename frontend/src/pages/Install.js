import React, { useState } from 'react';
import { Page, Card, TextField, Button, Banner, Text, List } from '@shopify/polaris';
import { useApi } from '../hooks/useApi';

function Install() {
  const { get, loading } = useApi();
  const [shop, setShop] = useState('');
  const [installUrl, setInstallUrl] = useState('');
  const [status, setStatus] = useState(null);
  const [error, setError] = useState('');

  const handleInstall = async () => {
    if (!shop) return;
    setError('');
    try {
      const data = await get(`/auth/install?shop=${shop}`);
      setInstallUrl(data.installUrl);
    } catch {
      setError('Failed to generate install URL. Make sure the backend is running.');
    }
  };

  const handleCheckStatus = async () => {
    if (!shop) return;
    setError('');
    try {
      const data = await get(`/auth/status?shop=${shop}`);
      setStatus(data);
    } catch {
      setError('Failed to check status.');
    }
  };

  return (
    <Page title="Install Plugin">
      <Card>
        <div style={{ padding: '20px' }}>
          <Text variant="headingMd" as="h2">Connect your Shopify Store</Text>
          <div style={{ marginTop: '8px', marginBottom: '20px', color: '#6d7175' }}>
            Enter your Shopify store domain to install this plugin.
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end', marginBottom: '16px' }}>
            <div style={{ flex: 1 }}>
              <TextField
                label="Store domain"
                placeholder="your-store.myshopify.com"
                value={shop}
                onChange={setShop}
                autoComplete="off"
              />
            </div>
            <Button onClick={handleInstall} loading={loading} variant="primary">
              Get Install URL
            </Button>
            <Button onClick={handleCheckStatus} loading={loading}>
              Check Status
            </Button>
          </div>

          {error && <Banner tone="critical" onDismiss={() => setError('')}>{error}</Banner>}

          {installUrl && (
            <Banner tone="success" title="Install URL Generated">
              <Text>Click the link below to install the app on your store:</Text>
              <div style={{ marginTop: '8px' }}>
                <a href={installUrl} target="_blank" rel="noreferrer" style={{ color: '#008060' }}>
                  {installUrl}
                </a>
              </div>
            </Banner>
          )}

          {status && (
            <Banner tone={status.connected ? 'success' : 'warning'}
              title={status.connected ? 'Store Connected' : 'Store Not Connected'}>
              {status.connected && (
                <List>
                  <List.Item>Shop: {status.shop}</List.Item>
                  <List.Item>Installed at: {status.installedAt}</List.Item>
                </List>
              )}
            </Banner>
          )}
        </div>
      </Card>

      <Card>
        <div style={{ padding: '20px' }}>
          <Text variant="headingMd" as="h2">How OAuth Works</Text>
          <div style={{ marginTop: '12px' }}>
            <List type="number">
              <List.Item>Merchant visits the install URL generated above</List.Item>
              <List.Item>Shopify asks the merchant to approve the requested permissions</List.Item>
              <List.Item>Shopify redirects to <code>/api/auth/callback</code> with an authorization code</List.Item>
              <List.Item>Backend exchanges the code for a permanent access token</List.Item>
              <List.Item>Plugin is now installed and can make API calls on behalf of the store</List.Item>
            </List>
          </div>
        </div>
      </Card>
    </Page>
  );
}

export default Install;
