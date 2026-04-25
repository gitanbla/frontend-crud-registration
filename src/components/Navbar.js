'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav style={{
        position: 'fixed', 
        display: 'flex',
        alignItems: 'center', 
        backgroundColor: '#4f3e3b', 
        padding: '15px 30px', 
        width: '100%', 
        boxSizing: 'border-box',
        top: 0,
        left: 0, 
        zIndex: 1000,
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
      }}>
        
        <Link href="/" style={{ color: '#E6CCB2', display: 'flex', alignItems: 'center' }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
        </Link>

        <button onClick={toggleMenu} style={{
          background: 'none', 
          border: 'none', 
          color: '#E6CCB2', 
          cursor: 'pointer', 
          padding: '5px',
          display: 'flex',
          alignItems: 'center',
          margin: 0,
          marginLeft: '15px' 
        }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </nav>

      <div style={{ height: '60px' }}></div>

      {isOpen && (
        <div 
          onClick={toggleMenu}
          style={{
            position: 'fixed', 
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.6)', 
            zIndex: 1001,
          }}
        />
      )}

      <div style={{
        position: 'fixed', 
        top: 0, 
        left: isOpen ? '0' : '-300px', 
        width: '280px', 
        height: '100vh',
        backgroundColor: '#3e2723',
        color: 'white', 
        zIndex: 1002,
        transition: 'left 0.3s ease-in-out',
        boxShadow: isOpen ? '4px 0 20px rgba(0,0,0,0.5)' : 'none',
        padding: '30px 20px', 
        boxSizing: 'border-box',
        fontFamily: 'Arial, sans-serif'
      }}>
        
        <button onClick={toggleMenu} style={{
          background: 'none', border: 'none', color: '#E6CCB2', cursor: 'pointer',
          marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '18px', fontWeight: 'bold',
          fontFamily: 'Arial, sans-serif'
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
          Tutup Menu
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <Link href="/kuliah" onClick={toggleMenu} style={{
            color: 'white', textDecoration: 'none', fontSize: '18px', fontWeight: '500',
            padding: '15px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '8px', borderLeft: '4px solid #D4A373', transition: '0.2s',
            fontFamily: 'Arial, sans-serif'
          }}>
            Data Pendaftar
          </Link>
          
          <Link href="/kuliah/tambah" onClick={toggleMenu} style={{
            color: 'white', textDecoration: 'none', fontSize: '18px', fontWeight: '500',
            padding: '15px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '8px', borderLeft: '4px solid #D4A373', transition: '0.2s',
            fontFamily: 'Arial, sans-serif'
          }}>
            Halaman Registrasi
          </Link>
        </div>

        <div style={{ position: 'absolute', bottom: '30px', left: '20px', color: '#999', fontSize: '12px' }}>
          Portal Registration © 2026
        </div>
      </div>
    </>
  );
}