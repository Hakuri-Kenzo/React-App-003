
const Header = (props) => {
    const { top, main } = props;
    const number = 42;

    return (
        <header>
            <div>{top}</div>
            <div>{main}</div>
            <div>{number}</div>
        </header>
    );
}

export default Header;
