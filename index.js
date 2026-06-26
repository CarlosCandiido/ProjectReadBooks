const btnLogin = document.getElementById("btnLogin")
const btnCadastro = document.getElementById("btnCadastro")
const formLogin = document.getElementById("form-login")
const formCadastro = document.getElementById("form-cadastro")

const usuarios = [
    {
        id: 1,
        nome: "Nayara Calenzo",
        email: "queiroz.14@hotmail.com",
        senha: "1234"
    },
    {
        id: 2,
        nome: "Carlos Candido",
        email: "carlos@gmail.com",
        senha: "12345"
    }
]

btnCadastro.addEventListener("click", () => {
    btnLogin.classList.remove("bg-[#006970]", "text-white")
    btnCadastro.classList.add("bg-[#006970]", "text-white")
    formCadastro.classList.remove("hidden")
    formLogin.classList.add("hidden")
})

btnLogin.addEventListener("click", () => {
    btnLogin.classList.add("bg-[#006970]", "text-white")
    btnCadastro.classList.remove("bg-[#006970]", "text-white")
    formCadastro.classList.add("hidden")
    formLogin.classList.remove("hidden")
})

function HandleLogin(event) {
    event.preventDefault()
    const emailLogin = document.getElementById("emailLogin").value
    const senhaLogin = document.getElementById("senhaLogin").value

    const usuario = usuarios.find((usuario) => (
        emailLogin === usuario.email && senhaLogin === usuario.senha
    ))

    if (usuarios) {
        alert ("Login efetuado com sucesso")
    } else {
        alert ("Email ou Senha incorreta")
    }
}

function HandleCadastro(event) {
    event.preventDefault()

    const nomeCadastro = document.getElementById("nome").value
    const emailLogin = document.getElementById("emailLogin").value
    const senhaLogin = document.getElementById("senhaLogin").value

}