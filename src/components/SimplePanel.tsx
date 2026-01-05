import React from 'react';
import { PanelProps } from '@grafana/data';

interface SimpleOptions {}

export const SimplePanel: React.FC<PanelProps<SimpleOptions>> = ({ width, height }) => {
  return (
    <div
      style={{
        width,
        height,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ fontSize: 18, marginBottom: 8 }}>IKU Zeki Panel</div>
      <div style={{ opacity: 0.8 }}>
        Developed by <b>Zeki Doğan Bayar</b>
      </div>
    </div>
  );
};
