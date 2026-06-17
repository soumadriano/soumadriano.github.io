const app = document.querySelector("#app");

document.querySelector("#header").innerHTML = `
<nav>

    <div class="logo">
        Só<span>um</span>Adriano
    </div>

    <div class="menu">

        <a href="#">Início</a>

        <a href="#">Sobre</a>

        <a href="#">Projetos</a>

        <a href="#">Contato</a>

    </div>

</nav>
`;

app.innerHTML = `

<section class="hero">

<div class="container hero-content">

<div class="hero-text">

<h1>

Olá,

eu sou

<span>${CONFIG.fullname}</span>

</h1>

<h2>

Infraestrutura • Redes • Telecom • Segurança da Informação

</h2>

<p>

Comecei minha trajetória na Tecnologia aos 15 anos.
Hoje aplico minha experiência em infraestrutura,
telecomunicações, suporte técnico e redes, enquanto
continuo evoluindo em desenvolvimento de software
e cibersegurança.

</p>

<div class="buttons">

<a class="btn btn-primary"
href="${CONFIG.linkedin}"
target="_blank"
rel="noopener noreferrer">
LinkedIn
</a>

<a class="btn btn-outline"
href="${CONFIG.github}"
target="_blank"
rel="noopener noreferrer">
GitHub
</a>

<a class="btn btn-outline"
href="${CONFIG.credly}"
target="_blank"
rel="noopener noreferrer">
Credly
</a>

</div>

</div>

<div class="hero-image">

<img
src="assets/images/profile.jpeg"
alt="Adriano Santos">

</div>

</div>

</section>

`;