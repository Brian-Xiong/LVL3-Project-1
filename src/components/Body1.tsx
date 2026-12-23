


type Body1type = {
    image: string;
    number: number;
}

export const Body1 = (props: Body1type) => {
    return (
        <div>
            <img src={ props.image } />
            <h1>{props.number}</h1>
        </div>
    )
}