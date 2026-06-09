import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { BeneficiaryForm } from './BeneficiaryForm';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
      <h1>Beneficiary Update</h1>
      <p style={{ color: '#555', marginBottom: '1.5rem' }}>
        Workflow Engineer coding challenge — local preview only.
      </p>
      <BeneficiaryForm
        onSubmit={(values) => {
          console.log('Submitted:', values);
          alert('Submitted — check the browser console for values.');
        }}
      />
    </div>
  </StrictMode>,
);
