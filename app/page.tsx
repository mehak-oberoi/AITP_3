"use client";

import React, { useState, useEffect } from 'react';

export default function MishTeeDeliveryDashboard() {
  // State to manage the pulsing animation for the "Online" status
  const [pulseOpacity, setPulseOpacity] = useState(1);

  // Effect to toggle opacity every 800ms
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseOpacity((prev) => (prev === 1 ? 0.4 : 1));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  // ---------------------------------------------------------
  // INLINE STYLES CONFIGURATION
  // TYPE FIX: We use 'any' here to bypass strict TypeScript checks 
  // on properties like 'boxSizing' and 'display'.
  // ---------------------------------------------------------
  const styles: any = {
    // Outer container to center the mobile view on desktop screens
    container: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      backgroundColor: '#f0f2f5',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      padding: '20px',
      boxSizing: 'border-box',
    },
    // The actual mobile app frame
    mobileWrapper: {
      width: '100%',
      maxWidth: '500px',
      backgroundColor: '#ffffff',
      minHeight: '85vh',
      borderRadius: '24px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
    },
    // Top Header
    header: {
      padding: '20px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottom: '1px solid #f0f0f0',
      backgroundColor: '#fff',
    },
    logo: {
      width: '80px',
      height: 'auto',
      objectFit: 'contain',
    },
    // Status Badge (Green Pill)
    statusBadge: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: '#e8f5e9', // Light green bg
      padding: '6px 12px',
      borderRadius: '20px',
      border: '1px solid #c8e6c9',
    },
    statusDot: {
      width: '8px',
      height: '8px',
      backgroundColor: '#2e7d32', // Dark green dot
      borderRadius: '50%',
      marginRight: '8px',
      transition: 'opacity 0.8s ease-in-out',
      opacity: pulseOpacity, // Dynamic opacity for pulsing
    },
    statusText: {
      color: '#2e7d32',
      fontSize: '12px',
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    },
    // Main Scrollable Content
    mainContent: {
      padding: '24px',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
    },
    // Title Section
    titleSection: {
      textAlign: 'center',
      marginTop: '10px',
    },
    appTitle: {
      color: '#ff6600', // MishTee Orange
      fontSize: '22px',
      fontWeight: '800',
      margin: '0 0 8px 0',
      letterSpacing: '-0.5px',
    },
    subTitle: {
      color: '#666',
      fontSize: '14px',
      margin: 0,
    },
    // Task Card
    card: {
      backgroundColor: '#fff',
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 8px 30px rgba(0,0,0,0.06)', // Soft elevation
      border: '1px solid #f5f5f5',
    },
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '16px',
    },
    cardLabel: {
      fontSize: '11px',
      color: '#999',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '1px',
    },
    orderId: {
      fontSize: '11px',
      color: '#ff6600',
      fontWeight: '600',
    },
    customerName: {
      fontSize: '20px',
      fontWeight: '700',
      color: '#333',
      marginBottom: '20px',
      lineHeight: '1.3',
    },
    // Detail Rows (Icon + Text)
    detailRow: {
      display: 'flex',
      alignItems: 'flex-start',
      marginBottom: '16px',
      color: '#444',
      fontSize: '14px',
    },
    icon: {
      marginRight: '12px',
      fontSize: '16px',
      minWidth: '20px',
    },
    detailText: {
      lineHeight: '1.4',
    },
    paymentRow: {
      marginTop: '20px',
      paddingTop: '16px',
      borderTop: '1px dashed #eee',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontWeight: '600',
      color: '#333',
    },
    // Primary Button
    actionButton: {
      width: '100%',
      backgroundColor: '#ff6600',
      color: 'white',
      border: 'none',
      padding: '18px',
      borderRadius: '14px',
      fontSize: '16px',
      fontWeight: '700',
      cursor: 'pointer',
      marginTop: 'auto', // Pushes to bottom
      boxShadow: '0 4px 15px rgba(255, 102, 0, 0.25)',
      transition: 'transform 0.1s active',
    },
    // Bottom Navigation Bar
    bottomNav: {
      borderTop: '1px solid #f0f0f0',
      padding: '16px 30px',
      display: 'flex',
      justifyContent: 'space-between',
      backgroundColor: '#fff',
      alignItems: 'center',
    },
    navItem: {
      fontSize: '24px',
      cursor: 'pointer',
      opacity: 0.4, // Greyed out inactive
      filter: 'grayscale(100%)',
    },
    activeNavItem: {
      fontSize: '24px',
      cursor: 'pointer',
      color: '#ff6600',
      opacity: 1,
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.mobileWrapper}>
        
        {/* HEADER */}
        <header style={styles.header}>
          <img 
            src="https://raw.githubusercontent.com/sudhir-voleti/mishtee-magic/main/mishTee_logo.png" 
            alt="MishTee Logo" 
            style={styles.logo} 
          />
          <div style={styles.statusBadge}>
            <div style={styles.statusDot}></div>
            <span style={styles.statusText}>Agent Online</span>
          </div>
        </header>

        {/* MAIN BODY */}
        <main style={styles.mainContent}>
          
          <div style={styles.titleSection}>
            <h1 style={styles.appTitle}>mishTee Delivery Mitra</h1>
            <p style={styles.subTitle}>Good Morning, Rajesh! ☀️</p>
          </div>

          {/* TASK CARD */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.cardLabel}>Next Delivery</span>
              <span style={styles.orderId}>#ORD-8921</span>
            </div>
            
            <div style={styles.customerName}>Deliver to: Arjun Mehta</div>
            
            <div style={styles.detailRow}>
              <span style={styles.icon}>📍</span>
              <span style={styles.detailText}>Plot 45, Indiranagar 2nd Stage,<br/>Bangalore, KA</span>
            </div>
            
            <div style={styles.detailRow}>
              <span style={styles.icon}>🛍️</span>
              <span style={styles.detailText}>
                1kg Mysore Pak <br/>
                500g Kaju Katli (Gift Box)
              </span>
            </div>
            
            <div style={styles.paymentRow}>
              <span>Cash on Delivery</span>
              <span style={{color: '#ff6600', fontSize: '18px'}}>₹1,450</span>
            </div>
          </div>

          {/* ACTION BUTTON */}
          <button 
            style={styles.actionButton}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
            onTouchStart={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
            onTouchEnd={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            Start Navigation 🚀
          </button>

        </main>

        {/* FOOTER NAV */}
        <footer style={styles.bottomNav}>
          <div style={styles.activeNavItem}>🏠</div>
          <div style={styles.navItem}>📦</div>
          <div style={styles.navItem}>💵</div>
          <div style={styles.navItem}>👤</div>
        </footer>

      </div>
    </div>
  );
}
