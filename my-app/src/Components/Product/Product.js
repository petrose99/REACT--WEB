import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

function Product() {
    return (
        <div>

        <Card style={{ width: '13rem' }}>
                <Card.Img variant="top" src="https://placekitten.com/640/360" />
            <Card.Body>
                <Card.Title>Card Title</Card.Title>
                <Card.Text>
                    Some quick example text to build
                </Card.Text>
            </Card.Body>
            
            <Card.Body>
                <Card.Link href="#">Card Link</Card.Link>
                <Card.Link href="#">Another Link</Card.Link>
            </Card.Body>
        </Card>
        </div>
    );
}

export default Product;