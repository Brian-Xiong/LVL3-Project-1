
type Body3type = {
    header: string;
    description: string;
}

export const Body3 = (props: Body3type) => {
    return (
        <div>
            <h2>{props.header}</h2>
            <h3>{props.description}</h3>
        </div>
    )
}