import '../App.css'

// the Body1type Blueprint defines the properties (and their type) that this REACT component is allowed to recieve
// Therefore when we call this REACT Component in other files (EX: App.tsx)
// THIS SECTION IS OUR BLUEPRINT!!!!!!!!!!!!!
type Body1type = {
    // Body1tpye only has two properties in this custom blueprint
    image: string;
    number: number;
}

// we can use the ({image, number}: Body1type)
// to get the values at the specific keys that are listed (image and number).
// Compared to being able to get all the properties of this REACT Component

// THIS SECIION IS OUR REACT COMPONENT!!!!!!!!!!!!!!
export const Body1 = ({image, number}: Body1type) => {
    return (
        <div className="body1-section">
            <img src={ image } />
            <h1>{ number }</h1>
        </div>
    )
}


///////////////////////////////We can do the code above or below to acheieve wheat we want

// the TEST Blueprint defines the properties (and their type) that this REACT component is allowed to recieve
// (props: TEST) tells TypeScript that
// this component receives props matching the TEST type.
// Therefore, we can access specific properties defined in the "TEST" type
 
type TEST = {
    image: string;
    number: number;
}

// (props: TEST) tells React/TypeScript that the component receives properties matching that type.
// This way we can acces the "image" and "number" property of TEST
export const TESTBody1 = (props: TEST) => {
    return (
        <div className="body1-section">
            <img src={ props.image } /> 
            <h1>{ props.number }</h1>
        </div>
    )
}
