import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { FaBeer } from 'react-icons/fa';


function Category() {
    return (

        <Container>
            <Row>
                <Col><i><FaBeer /></i></Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
            </Row>
            <Row>
                <Col>1 of 2</Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
                <Col>2 of 2</Col>
            </Row>
        </Container>
    );
}

export default Category;