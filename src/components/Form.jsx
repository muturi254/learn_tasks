const Form = ({ children }) => {
    return (
        <form>
            <input type="text" />
            <button>Add</button>
            {children}
        </form>
    )
}

export default Form;