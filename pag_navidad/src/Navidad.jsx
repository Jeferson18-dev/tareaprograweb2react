import './estilo.css'
import {BrowserRouter,Link,Route,Routes} from 'react-router-dom'
import {useState} from 'react'
function Navidad(){
    return(
        <div>
            <Routes>
                <Route path="/" element={<Inicio/>}/>
                <Route path="/pag1" element={<Pag1/>}/>
                <Route path="/pag2" element={<Pag2/>}/>
                <Route path="/pag3" element={<Pag3/>}/>
                <Route path="/pag4" element={<Pag4/>}/>
            </Routes>
        </div>
    );
}
function Menu(){
    return(
        <nav>
            <ul>
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/pag1">Pag1</Link></li>
                <li><Link to="/pag2">Pag2</Link></li>
                <li><Link to="/pag3">Pag3</Link></li>
                <li><Link to="/pag4">Pag4</Link></li>
            </ul>
        </nav>
    );
}
function RedesSociales(){
    return(
        <div>
           <h2>Nuestras redes sociales</h2>
           <p className="xd">En tik tok:jefxd_14</p>
           <p className="xd">En instragram:jxfzon.java</p>
           <img className="publi" src="../public/tiktok.jpg" alt="" />  
        </div>
    );
}
function Grilla(){
    return(
        <div className="papa2">
            <div className="d1">
                <img className="gridas" src="../public/ere.jpg" alt="" />
            </div>
            <div className="d2">
                <img className="gridas" src="../public/gbg.jpg" alt="" />
            </div>
            <div className="d3">
                <img className="gridas" src="../public/klk.jpg" alt="" />
            </div>
            <div className="d4">
                <img className="gridas" src="../public/klk.jpg" alt="" />
            </div>
            <div className="d5">
                <img className="gridas" src="../public/gbg.jpg" alt="" />
            </div>
            <div className="d6">
                <img className="gridas" src="../public/ere.jpg" alt="" />
            </div>
            <h2>Grilla de imagenes</h2>
        </div>
    );
}
function Contarreg(){
    const [regalos,setregalos]=useState(0);
    const sumar = () =>{
        setregalos(regalos+1);
    }
    const restar = () =>{
        setregalos(regalos-1);
    }
    return(
        <div>
            <h2>Cantidad de regalos acumulados: {regalos}</h2>
            <button onClick={sumar}>
                Haga click para aumentar la cantidad de regalos
            </button>
            <button onClick={restar}>
                Haga click para restar la cantidad de regalos
            </button>
        </div>
    );
}
function Inicio(){
    return(
        <div className="padre">
            <div className="c1">
                <h1>Inicio</h1>
            </div>
            <div className="c2"><Menu/></div>
            <div className="c3">
                <div class="row">
                <div class="col-sm-6 mb-3 mb-sm-0">
                    <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">Bienvenido</h5>
                        <p class="card-text">La navidad es una de las festividades mas celebradas a nivel mundial</p>
                    </div>
                    </div>
                </div>
                <div class="col-sm-6">
                    <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">a la</h5>
                        <p class="card-text">es una fiesta dedicada especialmente a compartir en familia</p>
                    </div>
                    </div>
                </div>
                <div class="col-sm-6">
                    <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">página</h5>
                        <p class="card-text">donde tanto a niños y niñas se les da regalos o mas bien los trae Santa Claus</p>
                    </div>
                    </div>
                </div>
                <div class="col-sm-6">
                    <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">principal</h5>
                        <p class="card-text">fiesta muy importante </p>                      
                    </div>
                    </div>
                </div>
                </div>
            </div>
            <div className="c4">
                <RedesSociales/>
            </div>
            <div className="c5">
                <p className="xd">Jeferson Ariel Espejo Orihuela</p>
                <p className="xd">Carrera de Informatica-UMSA-PROGRAMACION WEB II</p>
            </div>
        </div>
    );
}
function Pag1(){
    return(
        <div className="padre">
            <div className="c1">
                <h1>Pagina 1</h1>
            </div>
            <div className="c2"><Menu/></div>
            <div className="c3">
                <div id="carouselExample" class="carousel slide">
                <div class="carousel-inner">
                    <div class="carousel-item active">
                    <img src="../public/ere.jpg" class="d-block w-100 " alt="..."/>
                    </div>
                    <div class="carousel-item">
                    <img src="../public/gbg.jpg" class="d-block w-100 " alt="..."/>
                    </div>
                    <div class="carousel-item">
                    <img src="../public/klk.jpg" class="d-block w-100 " alt="..."/>
                    </div>
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Next</span>
                </button>
                </div>
            </div>
            <div className="c4">
                <RedesSociales/>
            </div>
            <div className="c5">
                <p className="xd">Jeferson Ariel Espejo Orihuela</p>
                <p className="xd">Carrera de Informatica-UMSA-PROGRAMACION WEB II</p>
            </div>
        </div>
    );
}
function Pag2(){
    return(
        <div className="padre">
            <div className="c1">
                <h1>Pagina 2</h1>
            </div>
            <div className="c2"><Menu/></div>
            <div className="c3">
                <Grilla/>
            </div>
            <div className="c4">
                <RedesSociales/>
            </div>
            <div className="c5">
                <p className="xd">Jeferson Ariel Espejo Orihuela</p>
                <p className="xd">Carrera de Informatica-UMSA-PROGRAMACION WEB II</p>
            </div>
        </div>
    );
}
function Pag3(){
    return(
        <div className="padre">
            <div className="c1">
                <h1>Pagina 3</h1>
            </div>
            <div className="c2"><Menu/></div>
            <div className="c3">
                <Contarreg/>
            </div>
            <div className="c4">
                <RedesSociales/>
            </div>
            <div className="c5">
                <p className="xd">Jeferson Ariel Espejo Orihuela</p>
                <p className="xd">Carrera de Informatica-UMSA-PROGRAMACION WEB II</p>
            </div>
        </div>
    );
}
function Pag4(){
    return(
        <div className="padre">
            <div className="c1">
                <h1>Pagina 4</h1>
            </div>
            <div className="c2"><Menu/></div>
            <div className="c3">
                <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
                </button>
                <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                    <div class="modal-header">
                        <h1 class="modal-title fs-5" id="exampleModalLabel">Un poco de la navidad</h1>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        La navidad es una festividad tan linda que nos hace recordar el tiempo en familia,
                        una festividad que nos invita a reconciliarnos con nuestros semejantes y compartir tal ves una comida rica
                        como ser una picana, un paneton con chocolate caliente y pasarla bien
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    </div>
                    </div>
                </div>
                </div>
                <img className="publi" src="../public/pane.jpg" alt="" />
            </div>
            <div className="c4">
                <RedesSociales/>
            </div>
            <div className="c5">
                <p className="xd">Jeferson Ariel Espejo Orihuela</p>
                <p className="xd">Carrera de Informatica-UMSA-PROGRAMACION WEB II</p>
            </div>
        </div>
    );
}
export default Navidad;