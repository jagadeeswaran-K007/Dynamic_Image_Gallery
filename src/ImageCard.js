import React from 'react';

function ImageCard({ title, url, description }) {
    return (
        <article className="card">
            <React.Fragment>
                <div className="card-image-wrapper">
                    <img
                        src={url}
                        alt={title}
                        loading="lazy"
                        className="card-image"
                    />
                </div>
                <div className="card-content">
                    <h3 className="card-title">{title}</h3>
                    <p className="card-description">{description}</p>
                </div>
            </React.Fragment>
        </article>
    );
}

export default ImageCard;