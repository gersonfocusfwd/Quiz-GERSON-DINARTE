import React, { useState } from 'react';
import './../styles/clipsBasket.css';


const ComponentesClips = ({ clips }) => {
    const [id_video_activo, set_id_video_activo] = useState(null);

    const seleccionar_video = (id) => {
        set_id_video_activo(id);
    };

    return (
        <section className="clips-grid">
            {clips.map((clip) => (
                <div key={clip.id} className="clip-card" onClick={() => seleccionar_video(clip.id)}>
                    {id_video_activo === clip.id ? (
                        <div className="contenedor-video-incrustado">
                            
                            <iframe
                                src={`https://www.tiktok.com/embed/v2/${clip.tiktokId}?controls=0&rel=0`}
                                className="tiktok-frame"
                                allow="autoplay; fullscreen"
                                title={clip.titulo}
                            ></iframe>
                        </div>
                    ) : (
                        <div className="clip-thumbnail">
                            <img 
                                src={clip.imagen} 
                                alt={clip.titulo} 
                            />
                            <div className="play-overlay">
                                <span className="play-icon">▶</span>
                            </div>
                            <span className="clip-badge">TikTok</span>
                        </div>
                    )}
                    
                    <div className="clip-info">
                        <h3 className="titulo-clip">{clip.titulo}</h3>
                    </div>
                </div>
            ))}
        </section>
    );
};

export default ComponentesClips;