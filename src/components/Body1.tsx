import '../App.css'


type Body1type = {
    image: string;
    number: number;
}

export const Body1 = (props: Body1type) => {
    return (
        <div className="body1-section">
            <img src={ props.image } />
            <h1>{props.number}</h1>
        </div>
    )
}