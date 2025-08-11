// Стилі для parent, який може бути будь-якого кольору
const parentStyles = {
    backgroundColor: 'lightblue', // Задайте бажаний колір фону для parent
    position: 'relative', // Для коректного позиціонування
    height: '200px', // Задайте бажану висоту
};

// Стилі для children
const childrenStyles = {
    height: '50%', // Щоб зайняти всю висоту parent
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'red',
};

// Стилі для transparentChildren
const transparentChildrenStyles = {
    width: '50%', // Задайте бажану ширину
    height: '50%', // Задайте бажану висоту
    backgroundColor: 'rgba(255, 255, 255, 1)', // Прозорий білий колір
    position: 'absolute', // Для позиціонування відносно parent
};

const TestComponent = () => (
    <div style={parentStyles}>
        <div style={childrenStyles}>
            {/* Вміст children */}
            <div style={transparentChildrenStyles}>
                {/* Вміст transparentChildren */}
            </div>
        </div>
    </div>
);

export default TestComponent;
