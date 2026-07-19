import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import { Order } from '../types';

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 12,
    fontFamily: 'Helvetica',
    color: '#334155'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingBottom: 20
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a'
  },
  invoiceInfo: {
    textAlign: 'right'
  },
  bold: {
    fontWeight: 'bold',
    color: '#0f172a'
  },
  section: {
    marginBottom: 30
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    backgroundColor: '#f1f5f9',
    padding: 5,
    marginBottom: 10,
    color: '#0f172a'
  },
  row: {
    flexDirection: 'row',
    marginBottom: 5
  },
  label: {
    width: 120,
    color: '#64748b'
  },
  value: {
    flex: 1
  },
  table: {
    width: '100%',
    marginTop: 20
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#cbd5e1',
    paddingBottom: 5,
    marginBottom: 10
  },
  col1: { width: '40%' },
  col2: { width: '20%', textAlign: 'center' },
  col3: { width: '20%', textAlign: 'center' },
  col4: { width: '20%', textAlign: 'right' },
  tableRow: {
    flexDirection: 'row',
    paddingBottom: 5,
    marginBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9'
  },
  totalsArea: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#cbd5e1',
    paddingTop: 10,
    alignItems: 'flex-end'
  },
  totalRow: {
    flexDirection: 'row',
    marginBottom: 5,
    width: 200
  },
  totalLabel: {
    width: 120,
    textAlign: 'right',
    paddingRight: 10,
    color: '#64748b'
  },
  totalValue: {
    width: 80,
    textAlign: 'right'
  },
  grandTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
    marginTop: 5,
    paddingTop: 5,
    borderTopWidth: 1,
    borderTopColor: '#cbd5e1'
  },
  watermark: {
    position: 'absolute',
    top: 300,
    left: 100,
    opacity: 0.1,
    fontSize: 80,
    transform: 'rotate(-45deg)',
    color: '#000'
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: 10,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingTop: 10
  }
});

interface InvoiceProps {
  order: Order;
}

export const InvoiceDocument: React.FC<InvoiceProps> = ({ order }) => {
  const isPaid = order.paymentType === 'Prepaid' && order.paymentStatus === 'paid';
  
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Watermark */}
        {isPaid ? (
          <Text style={[styles.watermark, { color: '#10b981' }]}>PAID</Text>
        ) : (
          <Text style={[styles.watermark, { color: '#ef4444' }]}>PENDING</Text>
        )}

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>LOGICORE</Text>
            <Text style={{ fontSize: 10, marginTop: 5, color: '#64748b' }}>Modern Logistics & Dispatch</Text>
          </View>
          <View style={styles.invoiceInfo}>
            <Text style={styles.bold}>TAX INVOICE</Text>
            <Text style={{ marginTop: 5 }}>Order ID: {order.id}</Text>
            <Text>Date: {new Date(order.createdAt).toLocaleDateString()}</Text>
          </View>
        </View>

        {/* Customer & Route Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CONSIGNMENT DETAILS</Text>
          
          <View style={styles.row}>
            <Text style={styles.label}>Customer Email:</Text>
            <Text style={styles.value}>{order.customerEmail}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Route:</Text>
            <Text style={styles.value}>{order.pickupZone} {'->'} {order.dropZone}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Service Class:</Text>
            <Text style={styles.value}>{order.orderType === 'B2B' ? 'Business Enterprise (B2B)' : 'Consumer Delivery (B2C)'}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Payment Terms:</Text>
            <Text style={styles.value}>
              {order.paymentType} {order.paymentType === 'Prepaid' ? `(${order.paymentStatus.toUpperCase()})` : ''}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Dimensions & Wt:</Text>
            <Text style={styles.value}>
              {order.length} x {order.width} x {order.height} cm | Volumetric: {order.volumetricWeight} kg
            </Text>
          </View>
        </View>

        {/* Charges Table */}
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.bold, styles.col1]}>Description</Text>
            <Text style={[styles.bold, styles.col2]}>Rate Base</Text>
            <Text style={[styles.bold, styles.col3]}>Multiplier</Text>
            <Text style={[styles.bold, styles.col4]}>Amount</Text>
          </View>

          <View style={styles.tableRow}>
            <Text style={styles.col1}>Base Transportation Charge</Text>
            <Text style={styles.col2}>-</Text>
            <Text style={styles.col3}>1</Text>
            <Text style={styles.col4}>${order.baseRate.toFixed(2)}</Text>
          </View>

          {order.weightSurplusCharge > 0 && (
            <View style={styles.tableRow}>
              <Text style={styles.col1}>Weight Surplus Surcharge</Text>
              <Text style={styles.col2}>Overweight</Text>
              <Text style={styles.col3}>-</Text>
              <Text style={styles.col4}>${order.weightSurplusCharge.toFixed(2)}</Text>
            </View>
          )}

          {order.codSurcharge > 0 && (
            <View style={styles.tableRow}>
              <Text style={styles.col1}>Cash Handling Fee (COD)</Text>
              <Text style={styles.col2}>Flat Fee</Text>
              <Text style={styles.col3}>-</Text>
              <Text style={styles.col4}>${order.codSurcharge.toFixed(2)}</Text>
            </View>
          )}
        </View>

        {/* Totals */}
        <View style={styles.totalsArea}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal:</Text>
            <Text style={styles.totalValue}>${order.totalCharge.toFixed(2)}</Text>
          </View>
          <View style={[styles.totalRow, styles.grandTotal]}>
            <Text style={[styles.totalLabel, { color: '#0f172a' }]}>Total Charge:</Text>
            <Text style={styles.totalValue}>${order.totalCharge.toFixed(2)}</Text>
          </View>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          This is a system-generated document. For any inquiries, contact support@logicore.com.
        </Text>
      </Page>
    </Document>
  );
};
