from flask import Flask, render_template, request, redirect, flash, url_for, make_response
from flask_mysqldb import MySQL
from config import config 
from werkzeug.security import generate_password_hash
from models.entities.User import User
from models.ModelUser import ModelUser
from flask_login import LoginManager, login_user, logout_user, login_required , current_user
from flask_mail import Mail, Message
from xhtml2pdf import pisa
from io import BytesIO
from datetime import datetime



erizopetApp = Flask(__name__)
erizopetApp.config.from_object(config['development'])
db = MySQL(erizopetApp)
mail= Mail(erizopetApp)
adminUsuarios = LoginManager(erizopetApp) 

@adminUsuarios.user_loader 
def agregarUsuario(id):
      return ModelUser.get_by_id(db, id)

@erizopetApp.route('/')
def home():
      return  render_template('home.html')

@erizopetApp.route('/signup',methods=['GET','POST'])
def signup():
      if request.method == 'POST':
            nombre = request.form['nombre']
            correo = request.form['correo']
            clave = request.form['clave']
            claveCifrada = generate_password_hash(clave)
            regUsuario = db.connection.cursor()

            regUsuario.execute("INSERT INTO usuario (nombre, correo, clave) VALUES(%s,%s,%s)",(nombre, correo, claveCifrada))

            db.connection.commit()

            msg = Message(
            'Bienvenido Erizopet',
            sender='romina.gomez3502@alumnos.udg.mx',
            recipients=[correo]
            )

            msg.body = f"""
        Hola {nombre},

        Gracias por registrarte en Erizopet.

        Tu cuenta ha sido creada correctamente y ya puedes acceder a nuestra plataforma.

        ¡Te damos la bienvenida a la mejor tienda especializada en erizos!

        Saludos,
        Equipo Erizopet
        """
            
            
            mail.send(msg)

            return render_template('home.html')
      else:
            return render_template('home.html')

      
@erizopetApp.route('/signin', methods=['GET', 'POST'])
def signin():

    if request.method == 'POST':

        usuario = User(
            0,
            None,
            request.form['correo'],
            request.form['clave'],
            None
        )

        usuarioAutenticado = ModelUser.signin(db, usuario)

        if usuarioAutenticado is not None:

            login_user(usuarioAutenticado)

            if usuarioAutenticado.clave:

                if usuarioAutenticado.perfil == 'A':
                    return redirect(url_for('home_admin'))
                else:
                    return redirect(url_for('home_user'))

            flash('Contraseña Incorrecta')
            return redirect(url_for('home'))

        flash('Usuario Inexistente')
        return redirect(url_for('home'))

    return render_template('home.html')

@erizopetApp.route('/signout',methods =['GET','POST'])
def signout():
      logout_user()
      return redirect(url_for('home'))

@erizopetApp.route('/home_admin', methods =['GET', 'POST'])
def home_admin():
      return render_template('home_admin.html')

@erizopetApp.route('/home_user', methods=['GET', 'POST'])
def home_user():
      selerizo = db.connection.cursor()
      selerizo.execute("SELECT * FROM erizo")
      e = selerizo.fetchall()
      selerizo.close()
      return render_template('home_user.html', erizo=e)


@erizopetApp.route('/sUsuario', methods=['GET', 'POST'])
@login_required
def sUsuario():
      if current_user.perfil == 'A':
           selUsuario = db.connection.cursor()
           selUsuario.execute("SELECT * FROM usuario")
           u=selUsuario.fetchall()
           selUsuario.close()
           return render_template('users.html', usuarios=u)
      else:
             flash('No tiene permisos para acceder a esta página')
             return redirect(url_for('home'))    

@erizopetApp.route('/iUsuario',methods=['GET','POST'])
@login_required
def iUsuario():
      if request.method == 'POST' and current_user.perfil == 'A':
            nombre = request.form['nombre']
            correo = request.form['correo']
            clave = request.form['clave']
            claveCifrada = generate_password_hash(clave)
            perfil = request.form['perfil']
            regUsuario = db.connection.cursor()
            regUsuario.execute("INSERT INTO usuario (nombre, correo, clave, perfil) VALUES (%s,%s,%s,%s)",(nombre, correo, claveCifrada,perfil))
            db.connection.commit()
            regUsuario.close()
            flash('Usuario Registrado Correctamente')
            return redirect(url_for('sUsuario'))
      else:
           return redirect (url_for('home'))

@erizopetApp.route('/uUsuario/<int:id>',methods=['GET','POST'])
@login_required
def uUsuario(id):
      if request.method == 'POST' and current_user.perfil == 'A':
            nombre = request.form['nombre']
            correo = request.form['correo']
            perfil = request.form['perfil']
            actUsuario = db.connection.cursor ()
            actUsuario.execute(
                  "UPDATE usuario SET nombre=%s, correo=%s, perfil=%s WHERE id=%s",
            (nombre, correo, perfil, id))
            db.connection.commit()
            actUsuario.close()
            flash("Usuario actualizado correctamente")
            return redirect(url_for('sUsuario'))
      else:
           return redirect(url_for('home'))

@erizopetApp.route('/dUsuario/<int:id>',methods=['GET','POST'])
@login_required
def dUsuario(id):
      if request.method == 'POST' and current_user.perfil == 'A':
           delUsuario = db.connection.cursor()
           delUsuario.execute("DELETE FROM usuario WHERE id=%s",(id,))
           db.connection.commit()
           delUsuario.close()
           flash("Usuario eliminado correctamente")
           return redirect(url_for('sUsuario'))
      else:
           return redirect(url_for('home'))

@erizopetApp.route('/sErizo', methods=['GET', 'POST'])
@login_required
def sErizo():
        if current_user.perfil =='A':
            selectErizo = db.connection.cursor()
            selectErizo.execute("SELECT * FROM erizo")
            e = selectErizo.fetchall()
            selectErizo.close()
            return render_template('erizo.html', erizo=e)
        else:
            flash('NO tiene permisos para acceder a esta página')
            return redirect(url_for('home'))
        
@erizopetApp.route('/newErizo', methods=['GET', 'POST'])
@login_required
def newErizo():

    if current_user.perfil == 'A':

        if request.method == 'POST':

            id_usuario = request.form['id_usuario']
            nombre = request.form['nombre']
            color = request.form['color']
            sexo = request.form['sexo']
            fecha_nacimiento = request.form['fecha_nacimiento']
            precio = request.form['precio']
            estado = request.form['estado']
            imagen = request.form['imagen']

            nuevoErizo = db.connection.cursor()

            nuevoErizo.execute(
                """
                INSERT INTO erizo
                (id_usuario, nombre, color, sexo, fecha_nacimiento, precio, estado, imagen)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                """,
                (
                    id_usuario,
                    nombre,
                    color,
                    sexo,
                    fecha_nacimiento,
                    precio,
                    estado,
                    imagen
                )
            )

            db.connection.commit()
            nuevoErizo.close()

            flash('Se agregó con éxito el nuevo erizo')
            return redirect(url_for('sErizo'))

        return render_template('erizo.html')

    else:
        flash('No tiene permisos para acceder a esta página')
        return redirect(url_for('home'))
        
@erizopetApp.route('/actErizo/<int:id>',methods=['GET' , 'POST'])
@login_required
def actErizo(id):

    if request.method == 'POST' and current_user.perfil == 'A':

      id_usuario = request.form['id_usuario']
      nombre = request.form['nombre']
      color = request.form['color']
      sexo = request.form['sexo'] 
      fecha_nacimiento= request.form['fecha_nacimiento'] 
      precio = request.form['precio'] 
      estado = request.form['estado'] 
      imagen = request.form['imagen'] 
        
      actErizo = db.connection.cursor()

      actErizo.execute(
            "UPDATE erizo SET id_usuario=%s, nombre=%s, color=%s, sexo=%s, fecha_nacimiento=%s, precio=%s, estado=%s, imagen=%s WHERE id_erizo=%s",
            (id_usuario,nombre, color , sexo, fecha_nacimiento, precio, estado, imagen, id))

      db.connection.commit()

      actErizo.close()

      flash("Se ha actualizado el Eriz@")

      return redirect(url_for('sErizo'))

    else:

        return redirect(url_for('home'))

@erizopetApp.route('/elErizo/<int:id>',methods=['GET' , 'POST'])
@login_required
def elErizo(id):

    if request.method == 'POST' and current_user.perfil == 'A':

        elErizo = db.connection.cursor()

        elErizo.execute(
            "DELETE FROM erizo WHERE id_erizo=%s",
            (id,)
        )

        db.connection.commit()

        elErizo.close()

        flash("El Erizo se ha eliminado correctamente")

        return redirect(url_for('sErizo'))

    else:

        return redirect(url_for('home'))
    
@erizopetApp.route('/reporte')
@login_required
def reporte():

    if current_user.perfil == 'A':

        cursor = db.connection.cursor()
        cursor.execute("SELECT * FROM erizo")

        erizo = cursor.fetchall()
        total = len(erizo)

        fecha = datetime.now().strftime("%d/%m/%Y")

        return render_template(
            'reporte.html',
            erizo=erizo,
            total=total,
            fecha=fecha
        )

    return redirect(url_for('home'))


@erizopetApp.route('/reporte/pdf')
@login_required
def reporte_pdf():

    if current_user.perfil == 'A':

        cursor = db.connection.cursor()
        cursor.execute("SELECT * FROM erizo")

        erizo = cursor.fetchall()
        total = len(erizo)

        fecha = datetime.now().strftime("%d/%m/%Y")

        html = render_template(
            'reporte.html',
            erizo=erizo,
            total=total,
            fecha=fecha
        )

        pdf = BytesIO()

        pisa.CreatePDF(
            html,
            dest=pdf
        )

        response = make_response(pdf.getvalue())

        response.headers['Content-Type'] = 'application/pdf'

        response.headers['Content-Disposition'] = (
            'attachment; filename=reporte_erizos.pdf'
        )

        return response

    return redirect(url_for('home'))
      



if __name__ == '__main__':
     erizopetApp.run(debug=True,port=2062)


     