let usuarioActual = localStorage.getItem("sesionActual");

let vida = 100;
let cordura = 100;
let energia = 100;
let pistas = 0;
let confianza = 0;
let nodoActual = "intro";

let statsAnteriores = null;

const nodos = {
  intro: {
    titulo: "Introducción",
    imagen: "intro.png",
    texto: "Edith Colson nunca encajó en los moldes de la alta sociedad ni en las reglas del bajo mundo. Era una ingeniera nata. Días antes del colapso definitivo descubrió que las corporaciones habían sobreexplotado el núcleo terrestre. La Tierra estaba muriendo por dentro y el aire pronto sería irrespirable. Edith decidió construir una salida y buscar un nuevo hogar en las estrellas.",
    opciones: [{texto:"Comenzar", siguiente:"n1"}]
  },

  n1: {
    titulo: "Nodo 1: El enfoque del proyecto",
    imagen: "nodo 1.png",
    texto: "Encerrada en su taller clandestino, Edith repasa sus cálculos mientras la presión atmosférica desciende. Debe decidir bajo qué filosofía construirá su única oportunidad de escape.",
    opciones: [
      {texto:"A. Construir una nave grande para rescatar a un grupo del bajo mundo.", siguiente:"n2a", cambios:{confianza:20, energia:-15, cordura:-5}},
      {texto:"B. Construir una nave ligera e individual para escapar rápido.", siguiente:"n2b", cambios:{energia:15, confianza:-10, cordura:5}}
    ]
  },

  n2a: {
    titulo: "Nodo 2A: El problema de los recursos",
    imagen: "nodo2A.png",
    texto: "La nave comunitaria toma forma, pero su enorme tamaño exige energía y materiales que no existen en el mercado negro del bajo mundo.",
    opciones: [
      {texto:"A. Reciclar motores mineros y reforzar el casco con chatarra.", siguiente:"n3a", cambios:{energia:-10, vida:10, confianza:10}},
      {texto:"B. Infiltrarse en depósitos de la élite para robar tecnología.", siguiente:"n3b", cambios:{energia:20, vida:-10, pistas:1, cordura:-10}}
    ]
  },

  n2b: {
    titulo: "Nodo 2B: El dilema del aislamiento",
    imagen: "nodo2B.png",
    texto: "La nave ligera está casi terminada. Edith descubre que viajar sola la dejaría vulnerable ante cualquier falla técnica.",
    opciones: [
      {texto:"A. Sumar a dos mecánicos de confianza y duplicar las reservas.", siguiente:"n3c", cambios:{confianza:25, energia:-15, vida:10}},
      {texto:"B. Mantener el diseño individual y usar una IA experimental.", siguiente:"n3d", cambios:{pistas:1, energia:10, confianza:-15, cordura:-5}}
    ]
  },

  n3a: {
    titulo: "Nodo 3A: Peso excesivo",
    imagen: "nodo3A.png",
    texto: "Los motores mineros rugen, pero el casco de chatarra hace que la nave sea demasiado pesada para vencer la gravedad terrestre.",
    opciones: [
      {texto:"A. Sacrificar la mitad de las raciones y equipos de respaldo.", siguiente:"n4a", cambios:{energia:15, vida:-10, confianza:5}},
      {texto:"B. Instalar propulsores auxiliares de combustible sólido.", siguiente:"n4b", cambios:{energia:25, vida:-20, cordura:-5}}
    ]
  },

  n3b: {
    titulo: "Nodo 3B: Persecución en la superficie",
    imagen: "nodo3B.png",
    texto: "Edith roba los núcleos de energía, pero la seguridad rastrea su firma hasta el taller. Los primeros grandes sismos comienzan a sacudir la ciudad.",
    opciones: [
      {texto:"A. Adelantar el lanzamiento en medio de la tormenta.", siguiente:"n4b", cambios:{energia:-10, vida:-15, cordura:-10}},
      {texto:"B. Resistir unas horas para calibrar los escudos térmicos.", siguiente:"n4a", cambios:{energia:10, vida:-5, pistas:1}}
    ]
  },

  n3c: {
    titulo: "Nodo 3C: El límite de tiempo",
    imagen: "nodo3C.png",
    texto: "Modificar la cabina consume horas vitales. Afuera, el cielo se vuelve rojo y aparecen grietas alrededor de la plataforma.",
    opciones: [
      {texto:"A. Despegar de inmediato con navegación al 70%.", siguiente:"n4c", cambios:{energia:-10, vida:-10, cordura:-5}},
      {texto:"B. Esperar cinco minutos para completar combustible y mapas.", siguiente:"n4d", cambios:{energia:10, pistas:2, vida:-5}}
    ]
  },

  n3d: {
    titulo: "Nodo 3D: Fallo de código",
    imagen: "nodo3D.png",
    texto: "La IA detecta un riesgo crítico y sugiere abortar la misión.",
    opciones: [
      {texto:"A. Anular los protocolos de seguridad y tomar el timón.", siguiente:"n4d", cambios:{confianza:10, vida:5, cordura:-5}},
      {texto:"B. Reescribir el código para priorizar el escape.", siguiente:"n4c", cambios:{pistas:2, cordura:-15, energia:10}}
    ]
  },

  n4a: {
    titulo: "Nodo 4A: Ascenso pesado",
    imagen: "n4a.svg",
    texto: "La nave alcanza la órbita baja, pero el combustible restante es insuficiente para frenar en una estación cercana. Edith debe apuntar hacia un exoplaneta lejano.",
    opciones: [
      {texto:"A. Apagar sistemas no esenciales y entrar en hibernación.", siguiente:"n5a", cambios:{energia:20, vida:-5, cordura:-5}},
      {texto:"B. Usar la gravedad de la Luna muerta como tirachinas.", siguiente:"n5b", cambios:{energia:-10, vida:-10, pistas:1}}
    ]
  },

  n4b: {
    titulo: "Nodo 4B: Despegue al límite",
    video: "despegando.mp4",
    texto: "La nave sale disparada entre rayos ionizados y la fractura final del suelo. Parte del revestimiento exterior se desprende.",
    opciones: [
      {texto:"A. Realizar una caminata espacial para sellar el casco.", siguiente:"n5b", cambios:{vida:-20, energia:-15, confianza:10}},
      {texto:"B. Aislar los sectores dañados y acelerar.", siguiente:"n5a", cambios:{energia:-20, vida:-5}}
    ]
  },

  n4c: {
    titulo: "Nodo 4C: Salto a ciegas",
    imagen: "n4c.svg",
    texto: "La nave ligera deja atrás la Tierra, pero los mapas estelares están incompletos y el destino es incierto.",
    opciones: [
      {texto:"A. Seguir una antigua señal de radio.", siguiente:"n5c", cambios:{pistas:2, cordura:-5}},
      {texto:"B. Calcular manualmente una trayectoria probable.", siguiente:"n5d", cambios:{energia:-10, pistas:1, confianza:5}}
    ]
  },

  n4d: {
    titulo: "Nodo 4D: Trayectoria perfecta",
    imagen: "n4d.svg",
    texto: "El encendido es una obra maestra. Los tanques principales se estabilizan con reservas óptimas.",
    opciones: [
      {texto:"A. Mantener una velocidad moderada para cuidar los motores.", siguiente:"n5d", cambios:{energia:15, vida:10, confianza:5}},
      {texto:"B. Forzar los propulsores para acortar el viaje.", siguiente:"n5c", cambios:{energia:-20, vida:-10, pistas:1}}
    ]
  },

  n5a: {
    titulo: "Nodo 5A: Silencio en la oscuridad",
    imagen: "n5a.svg",
    texto: "A mitad de la ruta aparece un cinturón de asteroides que bloquea la ruta directa al planeta.",
    opciones: [
      {texto:"A. Pilotar manualmente entre los asteroides.", siguiente:"n6a", cambios:{vida:-10, cordura:-5, confianza:10}},
      {texto:"B. Rodear el campo gastando combustible de reserva.", siguiente:"n6b", cambios:{energia:-25, vida:5}}
    ]
  },

  n5b: {
    titulo: "Nodo 5B: El impulso gravitacional",
    imagen: "n5b.svg",
    texto: "La honda gravitacional funciona, pero el calor extremo sobrecarga el reactor cuando el nuevo mundo aparece en los visores.",
    opciones: [
      {texto:"A. Desviar energía de los escudos hacia la refrigeración.", siguiente:"n6b", cambios:{energia:-20, vida:-5, pistas:1}},
      {texto:"B. Apagar el reactor y planear con la inercia acumulada.", siguiente:"n6a", cambios:{energia:10, vida:-10, cordura:5}}
    ]
  },

  n5c: {
    titulo: "Nodo 5C: El misterio de la señal",
    imagen: "n5c.svg",
    texto: "Aparece un planeta con océanos verdes y dos soles. Una tormenta magnética satura los tableros.",
    opciones: [
      {texto:"A. Usar instrumentos mecánicos y cálculo visual.", siguiente:"n6c", cambios:{pistas:1, confianza:15, cordura:5}},
      {texto:"B. Esperar en órbita hasta que ceda la tormenta.", siguiente:"n6d", cambios:{energia:-25, vida:5, cordura:-10}}
    ]
  },

  n5d: {
    titulo: "Nodo 5D: El horizonte desconocido",
    imagen: "n5d.svg",
    texto: "Frente a ellos aparece un mundo montañoso de aire prístino, pero con una gravedad considerablemente mayor que la terrestre.",
    opciones: [
      {texto:"A. Buscar una meseta elevada para aterrizar.", siguiente:"n6d", cambios:{energia:-10, vida:10, pistas:1}},
      {texto:"B. Apuntar hacia un valle verde y exigir al máximo el aterrizaje.", siguiente:"n6c", cambios:{vida:-15, energia:-10, confianza:10}}
    ]
  },

  n6a: {
    titulo: "Final 6A: El nuevo comienzo comunitario",
    imagen: "n6a.svg",
    texto: "La nave aterriza sobre una llanura de vegetación bioluminiscente. Edith desciende con su caja de herramientas mientras quienes un día la llamaron loca la reconocen como la arquitecta de su supervivencia.",
    final:true
  },

  n6b: {
    titulo: "Final 6B: Supervivencia al límite",
    imagen: "n6b.svg",
    texto: "El aterrizaje es abrupto y la nave queda sin combustible para volver a despegar. La tripulación sale ilesa y Edith descubre minerales raros y manantiales cristalinos. Puede construir una civilización desde cero.",
    final:true
  },

  n6c: {
    titulo: "Final 6C: Pioneros de lo desconocido",
    imagen: "n6c.svg",
    texto: "La nave se posa junto a un río cristalino bajo una aurora multicolor. El aire es puro, la atmósfera estable y el suelo fértil. Edith da el primer paso hacia un universo lleno de misterios.",
    final:true
  },

  n6d: {
    titulo: "Final 6D: La nueva frontera",
    imagen: "n6d.svg",
    texto: "Con la energía agotada, la nave logra posarse sobre un acantilado. Edith contempla el amanecer de un nuevo sol y prepara sus herramientas para comenzar el futuro.",
    final:true
  }
};

function aplicarCambios(cambios) {
  if (!cambios) return;

  vida += cambios.vida || 0;
  cordura += cambios.cordura || 0;
  energia += cambios.energia || 0;
  pistas += cambios.pistas || 0;
  confianza += cambios.confianza || 0;

  vida = limitar(vida, 0, 100);
  cordura = limitar(cordura, 0, 100);
  energia = limitar(energia, 0, 100);
  pistas = Math.max(0, pistas);
  confianza = Math.max(-100, Math.min(100, confianza));
}

function limitar(numero, minimo, maximo) {
  return Math.max(minimo, Math.min(maximo, numero));
}

function mostrarNodo() {
  const nodo = nodos[nodoActual];
  console.log(nodo);

  document.getElementById("nodeLabel").textContent = " | " + nodoActual;
  document.getElementById("nodeTitle").textContent = nodo.titulo;
  document.getElementById("nodeText").textContent = nodo.texto;

  const imgElement = document.getElementById("nodeImage");
//   const videoElement = document.getElementById("nodeVideo");
//   console.log(videoElement);

  if (nodo.video) {
    const cardElement= document.getElementById("gameCard");
    const videoElement=`<video id="nodeVideo" class="node-image" autoplay loop muted playsinline src="./assets/videos/${nodo.video}"></video>`
    cardElement.innerHTML +=videoElement; //agrega un nodo nuevo dentro del html en ves de borrar 
    //   videoElement.classList.remove("hidden");
    //   imgElement.classList.add("hidden");
    // videoElement.src = "./assets/video/" + nodo.video;
    // videoElement.load();
    // videoElement.play();
    //.catch(e => console.log("Error al reproducir video:", e));
    
  } else {
    const videoElement= document.getElementById("nodeVideo");
    if (videoElement != null){
            
    }
    console.log(videoElement);
    imgElement.src = "assets/img/" + nodo.imagen;
    
    imgElement.classList.remove("hidden");
    // videoElement.classList.add("hidden");
    // videoElement.pause();
  }

  actualizarStats();

  const choices = document.getElementById("choices");
  choices.innerHTML = "";

  if (nodo.final) {
    mostrarFinalSegunVariables(choices);
    return;
  }

  for (let i = 0; i < nodo.opciones.length; i++) {
    const opcion = nodo.opciones[i];
    const boton = document.createElement("button");
    boton.className = "choice";
    boton.textContent = opcion.texto;
    boton.onclick = function() {
      elegir(opcion);
    };
    choices.appendChild(boton);
  }
}

function elegir(opcion) {
  aplicarCambios(opcion.cambios);
  nodoActual = opcion.siguiente;
  guardarPartida(false);
  mostrarNodo();
}

function actualizarStats() {

  // Reunimos los valores actuales
  const valoresActuales = {
    vida: vida,
    cordura: cordura,
    energia: energia,
    pistas: pistas,
    confianza: confianza
  };

  // Recorremos todas las estadísticas
  for (const nombre in valoresActuales) {

    const elemento = document.getElementById(nombre);
    const valorNuevo = valoresActuales[nombre];

    // Actualizamos el número
    elemento.textContent = valorNuevo;

    // Eliminamos las flechas anteriores
    elemento.classList.remove("subio", "bajo");

    // Comparamos con los valores anteriores
    if (statsAnteriores !== null) {

      const valorAnterior = statsAnteriores[nombre];

      if (valorNuevo > valorAnterior) {
        elemento.classList.add("subio");
      }

      else if (valorNuevo < valorAnterior) {
        elemento.classList.add("bajo");
      }
    }
  }

  // Guardamos los valores actuales para la próxima comparación
  statsAnteriores = {...valoresActuales};
}

function mostrarFinalSegunVariables(contenedor) {
  let mensaje = "";

  if (vida <= 0 || cordura <= 0) {
    mensaje = "Edith llegó al nuevo mundo al límite de sus fuerzas. El viaje demostró que sobrevivir también tiene un costo.";
  } else if (pistas >= 4 && confianza >= 30) {
    mensaje = "FINAL VERDADERO: Edith no solo encontró un nuevo hogar; reunió conocimiento y personas suficientes para construir una nueva sociedad.";
  } else if (energia >= 70) {
    mensaje = "FINAL DE INGENIERÍA: Edith conserva suficiente energía para comenzar a reconstruir tecnología y estudiar el nuevo planeta.";
  } else {
    mensaje = "FINAL DE SUPERVIVENCIA: el nuevo mundo es incierto, pero Edith consiguió una oportunidad para empezar de nuevo.";
  }

  detenerAudioFondo();

  const p = document.createElement("p");
  p.textContent = mensaje;
  contenedor.appendChild(p);

  const reiniciar = document.createElement("button");
  reiniciar.textContent = "Jugar de nuevo";
  reiniciar.onclick = nuevaPartida;
  contenedor.appendChild(reiniciar);

  const borrar = document.createElement("button");
  borrar.textContent = "Borrar partida guardada";
  borrar.onclick = function() {
    localStorage.removeItem("partida_" + usuarioActual);
    alert("Partida borrada.");
  };
  contenedor.appendChild(borrar);

  localStorage.removeItem("partida_" + usuarioActual);
}

function registrarDatos() {
  return {
    vida: vida,
    cordura: cordura,
    energia: energia,
    pistas: pistas,
    confianza: confianza,
    nodoActual: nodoActual
  };
}

function guardarPartida(mostrarAlerta = true) {
  if (!usuarioActual) {
    alert("Tenés que iniciar sesión para guardar la partida.");
    return;
  }

  localStorage.setItem("partida_" + usuarioActual, JSON.stringify(registrarDatos()));

  if (mostrarAlerta) {
    alert("Partida guardada correctamente.");
  }
}

function cargarPartida() {
  const datos = localStorage.getItem("partida_" + usuarioActual);

  if (!datos) {
    alert("No hay una partida guardada.");
    return false;
  }

  const partida = JSON.parse(datos);
  vida = partida.vida;
  cordura = partida.cordura;
  energia = partida.energia;
  pistas = partida.pistas;
  confianza = partida.confianza;
  nodoActual = partida.nodoActual;

  statsAnteriores = null;
  
  return true;
}

// --- GESTIÓN DEL AUDIO DE FONDO ---

function reproducirAudioFondo() {
  const audioFondo = document.getElementById("audioFondo");
  if (audioFondo) {
    audioFondo.currentTime = 0;
    audioFondo.play().catch(e => console.log("Reproducción automática bloqueada por el navegador:", e));
  }
}

function detenerAudioFondo() {
  const audioFondo = document.getElementById("audioFondo");
  if (audioFondo) {
    audioFondo.pause();
    audioFondo.currentTime = 0;
  }
}

function nuevaPartida() {
  vida = 100;
  cordura = 100;
  energia = 100;
  pistas = 0;
  confianza = 0;
  nodoActual = "intro";
  
  statsAnteriores = null;

  mostrarPantalla("gameScreen");
  mostrarNodo();
  reproducirAudioFondo();
}

function continuarPartida() {
  if (cargarPartida()) {
    mostrarPantalla("gameScreen");
    mostrarNodo();
    reproducirAudioFondo();
  }
}

function registrarse() {
  const user = document.getElementById("registerUser").value.trim();
  const pass = document.getElementById("registerPass").value;

  if (user === "" || pass === "") {
    alert("Completá usuario y contraseña.");
    return;
  }

  const usuarios = JSON.parse(localStorage.getItem("usuarios") || "{}");

  if (usuarios[user]) {
    alert("Ese usuario ya está registrado.");
    return;
  }

  usuarios[user] = pass;
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  alert("Registro exitoso. Ahora podés iniciar sesión.");
}

function iniciarSesion() {
  const user = document.getElementById("loginUser").value.trim();
  const pass = document.getElementById("loginPass").value;
  const usuarios = JSON.parse(localStorage.getItem("usuarios") || "{}");

  if (!usuarios[user] || usuarios[user] !== pass) {
    alert("Usuario o contraseña incorrectos. Registrate para poder jugar.");
    return;
  }

  usuarioActual = user;
  localStorage.setItem("sesionActual", usuarioActual);
  mostrarMenu();
}

function cerrarSesion() {
  localStorage.removeItem("sesionActual");
  usuarioActual = null;
  mostrarPantalla("authScreen");
}

function mostrarMenu() {
  document.getElementById("welcomeText").textContent = "Bienvenida, " + usuarioActual + ".";
  const tienePartida = localStorage.getItem("partida_" + usuarioActual);
  document.getElementById("continueButton").style.display = tienePartida ? "inline-block" : "none";
  mostrarPantalla("menuScreen");
}

function mostrarPantalla(id) {
  document.getElementById("authScreen").classList.add("hidden");
  document.getElementById("menuScreen").classList.add("hidden");
  document.getElementById("gameScreen").classList.add("hidden");
  document.getElementById(id).classList.remove("hidden");
}

function volverMenu() {
  detenerAudioFondo();
  mostrarMenu();
}

if (usuarioActual) {
  mostrarMenu();
} else {
  mostrarPantalla("authScreen");
}