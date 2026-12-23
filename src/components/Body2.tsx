
type Body2type = {
    header: string;
    description: string;
    image: string
}

export const Body2 = (props: Body2type) => {
    return (
        <div>
            <img src={ props.image } />
            <h2>{props.header}</h2>
            <h3>{props.description}</h3>
        </div>
    )
}