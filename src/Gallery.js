import React from 'react';
import ImageCard from './ImageCard';
import { imageData } from './imageData';

function Gallery() {
    return (
        <div className="gallery-container">
            <header className="gallery-header">
                <h1>Dynamic Image Gallery</h1>
                <p>Historical Paintings</p>
            </header>

            <section className="gallery-grid">
                {imageData.map((item) => (
                    <ImageCard
                        key={item.id}
                        title={item.title}
                        url={item.url}
                        description={item.description}
                    />
                ))}
            </section>
        </div>
    );
}

export default Gallery;