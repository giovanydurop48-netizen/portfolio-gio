import React from 'react';

const UserCard = ({ pictureUrl, fullname, instagram, age, year, whatsapp, facebook }) => {
  const instagramUrl = `https://www.instagram.com/${instagram.replace('@', '')}`;
  const whatsappUrl = `https://web.whatsapp.com/send?phone=${whatsapp.replace('@', '')}`;
   const facebookUrl = `https://www.facebook.com/${facebook.replace('@', '')}`;
  return (
    <div
      style={{
        border: '5px solid #5f7694',
        borderRadius: '12px',
        padding: '20px',
        width: '280px',
        textAlign: 'center',
        boxShadow: '0 4px 6px rgba(83, 175, 114, 0.9)',
        backgroundColor: '#b1cdee',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}
    >
      <img
        src={pictureUrl}
        alt={`Foto profil ${fullname}`}
        style={{
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          objectFit: 'cover',
          marginBottom: '16px',
          border: '3px solid #4eb84b'
        }}
      />

      <div style={{ marginBottom: '20px' }}>
        <h3
          style={{
            margin: '0 0 4px 0',
            fontSize: '1.2rem',
            color: '#1E293B'
          }}
        >
          {fullname}
        </h3>

        <p
          style={{
            margin: '0',
            fontSize: '0.9rem',
            color: '#64748B'
          }}
        >
          @{instagram.replace('@', '')}
        
        </p>

        <p
          style={{
            margin: '5px 0 0',
            fontSize: '0.9rem',
            color: '#1E293B'
          }}
        >
          Umur: {age} tahun
        </p>

        <p
          style={{
            margin: '2px 0 0',
            fontSize: '0.9rem',
            color: '#1E293B'
          }}
        >
          Tahun Lahir: {year}
        </p>
      </div>

      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-block',
          width: '100%',
          padding: '10px 0',
          backgroundColor: '#c05b7d',
          color: '#e1e4de',
          textDecoration: 'none',
          borderRadius: '8px',
          fontWeight: '600',
          fontSize: '0.9rem',
          boxSizing: 'border-box'
        
        }}
          >
            kunjungi instagram
           </a>

            <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-block',
          width: '100%',
          margin: '10px 20px 30px 0px',
          padding: '10px 0',
          backgroundColor: '#c05b7d',
          color: '#e1e4de',
          textDecoration: 'none',
          borderRadius: '8px',
          fontWeight: '600',
          fontSize: '0.9rem',
          boxSizing: 'border-box'
          
        
        }}
          >
            watsapp
           </a>
            <a
            href={facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-block',
          width: '100%',
          margin: '10px 20px 30px 0px',
          padding: '10px 0',
          backgroundColor: '#c05b7d',
          color: '#e1e4de',
          textDecoration: 'none',
          borderRadius: '8px',
          fontWeight: '600',
          fontSize: '0.9rem',
          boxSizing: 'border-box'
          
        
        }}
          >
            fecebook
           </a>


          </div>
          );
          };

export default UserCard;