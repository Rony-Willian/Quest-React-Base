const Text = ({ uppercase, color }) => {
    return (
        <div>
            <p style={{ textTransform: uppercase ? 'uppercase' : 'none', color }}>
                Esse é um texto simples em caixa alta e colorido
            </p>
        </div>
    )
}

export default Text