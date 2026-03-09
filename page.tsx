'use client'

import { useMemo, useEffect } from 'react'

export default function Home() {
  // Generate random stars using useMemo
  const stars = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: `${Math.random() * 3}s`,
    size: Math.random() * 4 + 1
  })), [])

  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #16213e 50%, #0f0f23 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      color: 'white',
      textAlign: 'center',
      direction: 'rtl',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated stars background */}
      {stars.map(star => (
        <div
          key={star.id}
          style={{
            position: 'absolute',
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            background: 'white',
            borderRadius: '50%',
            animation: `twinkle 3s ease-in-out ${star.delay} infinite`,
            opacity: 0.6
          }}
        />
      ))}

      {/* الصلاة على النبي - أكبر وأوضح */}
      <div style={{
        position: 'absolute',
        top: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        fontSize: '1.3rem',
        color: 'rgba(255, 255, 255, 0.95)',
        fontFamily: 'Cairo, sans-serif',
        fontWeight: 700,
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.3), rgba(118, 75, 162, 0.3))',
        padding: '1rem 2rem',
        borderRadius: '50px',
        border: '2px solid rgba(255, 255, 255, 0.3)',
        animation: 'fadeInDown 1s ease-out',
        boxShadow: '0 5px 20px rgba(102, 126, 234, 0.3)',
        maxWidth: '90vw'
      }}>
        اللَّهُمَّ صَلِّ وَسَـــلِّمْ وَبَارِكْ على نَبِيِّنَـــا مُحمَّدﷺ
      </div>

      {/* Logo - أكبر */}
      <div style={{
        width: '160px',
        height: '160px',
        fontSize: '100px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.35), rgba(118, 75, 162, 0.35))',
        borderRadius: '50%',
        marginBottom: '2rem',
        animation: 'float 3s ease-in-out infinite',
        border: '4px solid rgba(255, 255, 255, 0.35)',
        boxShadow: '0 15px 50px rgba(102, 126, 234, 0.5)'
      }}>
        🩺
      </div>

      {/* Title - أكبر */}
      <h1 style={{
        fontSize: '3.2rem',
        fontWeight: 800,
        marginBottom: '1rem',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #28a745 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        fontFamily: 'Cairo, sans-serif',
        animation: 'fadeIn 1s ease-out'
      }}>
        منصة الامتحانات الطبية
      </h1>

      {/* Subtitle */}
      <p style={{
        fontSize: '1.4rem',
        color: 'rgba(255, 255, 255, 0.75)',
        marginBottom: '2.5rem',
        maxWidth: '600px',
        fontFamily: 'Cairo, sans-serif',
        lineHeight: 1.6
      }}>
        نظام امتحانات تفاعلي متكامل لتقييم المعرفة الطبية
      </p>

      {/* Features - أكبر */}
      <div style={{
        display: 'flex',
        gap: '1.5rem',
        marginBottom: '3rem',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          background: 'rgba(255, 255, 255, 0.12)',
          padding: '1rem 1.5rem',
          borderRadius: '50px',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          fontSize: '1.1rem'
        }}>
          <span style={{ fontSize: '1.6rem' }}>📝</span>
          <span style={{ fontFamily: 'Cairo, sans-serif' }}>أسئلة متنوعة</span>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          background: 'rgba(255, 255, 255, 0.12)',
          padding: '1rem 1.5rem',
          borderRadius: '50px',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          fontSize: '1.1rem'
        }}>
          <span style={{ fontSize: '1.6rem' }}>⏱️</span>
          <span style={{ fontFamily: 'Cairo, sans-serif' }}>مؤقت ذكي</span>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          background: 'rgba(255, 255, 255, 0.12)',
          padding: '1rem 1.5rem',
          borderRadius: '50px',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          fontSize: '1.1rem'
        }}>
          <span style={{ fontSize: '1.6rem' }}>📊</span>
          <span style={{ fontFamily: 'Cairo, sans-serif' }}>نتائج فورية</span>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          background: 'rgba(255, 255, 255, 0.12)',
          padding: '1rem 1.5rem',
          borderRadius: '50px',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          fontSize: '1.1rem'
        }}>
          <span style={{ fontSize: '1.6rem' }}>🎬</span>
          <span style={{ fontFamily: 'Cairo, sans-serif' }}>فيديو شرح المحاضرة</span>
        </div>
      </div>

      {/* Loading indicator */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.7rem',
        marginBottom: '2rem',
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: '1.1rem'
      }}>
        <div style={{
          width: '24px',
          height: '24px',
          border: '3px solid rgba(255, 255, 255, 0.3)',
          borderTopColor: '#667eea',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        <span style={{ fontFamily: 'Cairo, sans-serif' }}>جارٍ التحميل...</span>
      </div>

      {/* Button - أكبر */}
      <a
        href="/exam/index.html"
        style={{
          padding: '1.3rem 3.5rem',
          fontSize: '1.4rem',
          fontWeight: 700,
          color: 'white',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          border: 'none',
          borderRadius: '50px',
          cursor: 'pointer',
          textDecoration: 'none',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.8rem',
          transition: 'transform 0.3s, box-shadow 0.3s',
          boxShadow: '0 10px 30px rgba(102, 126, 234, 0.5)',
          fontFamily: 'Cairo, sans-serif',
          animation: 'pulse 2s infinite'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px) scale(1.03)'
          e.currentTarget.style.boxShadow = '0 15px 40px rgba(102, 126, 234, 0.7)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)'
          e.currentTarget.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.5)'
        }}
      >
        <span style={{ fontSize: '1.6rem' }}>🚀</span>
        ابدأ الامتحان الآن
      </a>

      {/* Credits */}
      <div style={{
        position: 'absolute',
        bottom: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <p style={{
          fontSize: '1.1rem',
          color: 'rgba(255, 255, 255, 0.65)',
          fontFamily: 'Cairo, sans-serif'
        }}>
          تصميم وتطوير: <span style={{ fontWeight: 700, color: '#667eea' }}>Mohamed Salah</span> 🎓
        </p>
      </div>

      {/* Animations */}
      <style jsx global>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.3); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInDown {
          from { opacity: 0; transform: translateX(-50%) translateY(-25px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }

        @keyframes pulse {
          0%, 100% { box-shadow: 0 10px 30px rgba(102, 126, 234, 0.5); }
          50% { box-shadow: 0 10px 40px rgba(102, 126, 234, 0.8); }
        }
        
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap');
      `}</style>
    </div>
  )
}
