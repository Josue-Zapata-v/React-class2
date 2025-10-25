function InstitutoCard({ nombre, descripcion, imagen }) {
  return (
    <div className="col d-flex">
      <div className="card h-100 shadow-sm flex-fill">
        <img
          src={imagen}
          className="card-img-top"
          alt={nombre}
          style={{ height: '200px', objectFit: 'cover' }} 
        />
        <div className="card-body">
          <h5 className="card-title">{nombre}</h5>
          <p className="card-text">{descripcion}</p>
        </div>
      </div>
    </div>
  );
}

export default InstitutoCard;
