from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
    helados = [
        {
            "nombre": "Vainilla Real", 
            "precio": 8, 
            "imagen": "https://images.unsplash.com/photo-1570197788417-0e82375c9371?q=80&w=500&auto=format&fit=crop",
            "desc": "Clásico cremoso con esencia natural de Madagascar."
        },
        {
            "nombre": "Chocolate Galáctico", 
            "precio": 10, 
            "imagen": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=500&auto=format&fit=crop",
            "desc": "Intenso chocolate oscuro con chispas mágicas."
        },
        {
            "nombre": "Fresa Silvestre", 
            "precio": 9, 
            "imagen": "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=500&auto=format&fit=crop",
            "desc": "Fresas frescas seleccionadas a mano."
        },
        {
            "nombre": "Menta Galáctica", 
            "precio": 12, 
            "imagen": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=500&auto=format&fit=crop",
            "desc": "Refrescante menta con trozos de chocolate estelar."
        },
        {
            "nombre": "Mango Tropical", 
            "precio": 11, 
            "imagen": "https://images.unsplash.com/photo-1534706936160-d5ee67737249?q=80&w=500&auto=format&fit=crop",
            "desc": "Exótico mango madurado bajo el sol."
        }
    ]
    return render_template('index.html', helados=helados)

if __name__ == '__main__':
    app.run(debug=True)
