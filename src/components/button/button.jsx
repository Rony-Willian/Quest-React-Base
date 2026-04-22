const Button = () => {
    return (
        <button onClick={(event) => alert('A label desse botão é "' + event.target.innerText + '"')}>
            Clique aqui
        </button>
    )
}

export default Button