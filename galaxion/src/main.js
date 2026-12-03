import * as THREE from 'three';
import './style.css';

const scene = new THREE.Scene();

scene.background = new
THREE.Color(0x02030b);

const camera = new
THREE.PerspectiveCamera(
    75,
    Window.innerWidth /
    window.innerHeight,
    0.1,
    1000

);

camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

document.querySelector('#app').appendChild(renderer.domElement);

const geometry = new
THREE.SphereGeometry(1.5, 48, 48);
const material = new
THREE.MeshStandardMaterial({
    color: 0x3155cc,
    roughness: 0.8

});

const planet = new
THREE.Mesh(geometry, material);
scene.add(planet);

const moonOrbit = new THREE.Group();
scene.add(moonOrbit);

const moonGeometry = new THREE.SphereGeometry(0.25, 32, 32);

const moonMaterial = new THREE.MeshStandardMaterial({ color: 0xcccccc, roughness: 1 });

const moon = new THREE.Mesh(moonGeometry, moonMaterial);

moon.position.x = 2.5;
moonOrbit.add(moon);

const marsGeometry = new THREE.SphereGeometry(0.65, 48, 48);

const marsMaterial = new THREE.MeshStandardMaterial({ color: 0xc75b32, roughness: 0.9 });

const mars = new THREE.Mesh(marsGeometry, marsMaterial);

mars.position.set(-4, 1, -2);

scene.add(mars);

const saturnGeometry = new THREE.SphereGeometry(0.9, 48, 48);
const saturnMaterial = new THREE.MeshStandardMaterial({
    color: 0xd6b879,
    roughness: 0.85
});

const saturn = new THREE.Mesh( saturnGeometry, saturnMaterial );

saturn.position.set(4, -1, -3);
scene.add(saturn);

const ringGeometry = new THREE.RingGeometry(1.2, 1.8, 96);

const ringMaterial = new THREE.MeshStandardMaterial({
    color: 0xc9a66b,
    side: THREE.DoubleSide,
    roughness: 0.9

});

const saturnRings = new THREE.Mesh( ringGeometry, ringMaterial );


saturnRings.rotation.x = Math.PI / 2.5;
saturn.add(saturnRings);

const spaceship = new THREE.Group();

const bodyGeometry = new THREE.ConeGeometry(0.35, 1.5, 8);
const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0xaaaaaa, metalness: 0.8, roughness: 0.3 })

const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
body.rotation.x = -Math.PI / 2;
spaceship.add(body);

const cockpitGeometry = new THREE.SphereGeometry(0.2, 16, 16);
const cockpitMaterial = new THREE.MeshStandardMaterial({ color: 0x00ccff, emissive: 0x003355 });

const cockpit = new THREE.Mesh(cockpitGeometry, cockpitMaterial);
cockpit.position.z = -0.25;
spaceship.add(cockpit);

spaceship.position.set(0, -2, 0);
scene.add(spaceship);

const keys = {};

window.addEventListener('keydown', (event) => {
    keys[event.key.toLowerCase()] = true;

    console.log("KEY PRESSED:", event.key);
});
window.addEventListener('keyup', (event) => {
    keys[event.key.toLowerCase()] = false;

});

function moveSpaceship() {
    const speed = 0.08;

    if (keys['w'] || keys['arrowup']) {
        spaceship.position.z -= speed;
    }
        
    if (keys['s'] || keys['arrowdown']) {
        spaceship.position.z += speed;
    }
       
    if (keys['a'] || keys['arrowleft']) {
        spaceship.position.x -= speed;
    }
        
    if (keys['d'] || keys['arrowright']) {
        spaceship.position.x += speed;
    }
        
    if (keys[' ']) {
        spaceship.position.y += speed;
    }
    if (keys['shift']) {
        spaceship.position.y -= speed;
        
    }
       

}




const light = new
THREE.PointLight(0xffffff, 40);
light.position.set(3, 3, 5);
scene.add(light);

const starGeometry = new THREE.BufferGeometry();

const starCount = 1500;
const starPositions = [];

for (let i = 0; i < starCount; i++) {
    starPositions.push(
        (Math.random() - 0.5) * 200,
        (Math.random() - 0.5) * 200,
        (Math.random() - 0.5) * 200

    );

}

starGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(starPositions, 3)

);
const starMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.35
});

const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);


     

scene.add(new
    THREE.AmbientLight(0xffffff, 0.5));

    function animate() {
        requestAnimationFrame(animate);

        planet.rotation.y += 0.003;
        planet.rotation.x += 0.001;
        
        mars.rotation.y += 0.004;
        saturn.rotation.y += 0.002;

        moonOrbit.rotation.y += 0.005;

        moveSpaceship();
        
        renderer.render(scene, camera);
        stars.rotation.y += 0.0002;
    }

    animate();
    
    window.addEventListener('resize', () => {
        camera.aspect = 
        window.innerWidth /
        window.innerHeight;
            camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);

    });


