import './App.css';
import InstitutoCard from './components/InstituteCard';

function App() {
  const institutes = [
    {
      id: 1,
      nombre: 'Tecsup',
      descripcion:
        'Tecsup es una organización educativa privada sin fines de lucro, dedicada a formar y capacitar profesionales.',
      imagen: 'https://www1.tecsup.edu.pe/sites/default/files/branches/image_mini/lima_0.png',
    },
    {
      id: 2,
      nombre: 'Idat',
      descripcion:
        'Instituto Idat con más de 35 años activando el potencial de los jóvenes. Entra y conoce nuestras carreras profesionales, Escuela de Coding y cursos virtuales.',
      imagen: 'https://cursostotales.com.pe/wp-content/uploads/2022/01/IDAT.jpg',
    },
    {
      id: 3,
      nombre: 'Certus',
      descripcion:
        'Carreras con futuro laboral! Encuentra las carreras técnicas, certificaciones y diplomas con más alta demanda en el mercado laboral. ¡Ingresa y conócenos!',
      imagen: 'https://www.certus.edu.pe/wp-content/uploads/2019/01/SJL_400.png',
    },
    {
      id: 4,
      nombre: 'Senati',
      descripcion:
        'Servicio Nacional de Adiestramiento en Trabajo Industrial. SENATI lleva 63 años brindando la mejor educación para las ocupaciones profesionales.',
      imagen:
        'https://www.businessempresarial.com.pe/wp-content/uploads/2021/07/senati_es_el_instituto_mas_recordado_de_lima_2.jpg',
    },
  ];

  return (
    <section className="py-4">
      <div className="container">
        <h1>Institutos App (Josue Zapata)</h1>
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {institutes.map((institute) => (
            <InstitutoCard
              key={institute.id}
              nombre={institute.nombre}
              descripcion={institute.descripcion}
              imagen={institute.imagen}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default App;
