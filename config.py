class Config: 
    SECRET_KEY = 'lalaeriza'
    DEBUG      = True

class DevelopmentConfig(Config):
    MYSQL_HOST = 'localhost'
    MYSQL_USER = 'root'
    MYSQL_PASSWORD = 'mysql'
    MYSQL_DB = 'erizopet'   
    MAIL_SERVER ='smtp.gmail.com'
    MAIL_PORT = 587
    MAIL_USE_TLS = True

    MAIL_USERNAME = 'romina.gomez3502@alumnos.udg.mx'  
    MAIL_PASSWORD = 'kzhy kwlr eqvx vhhc'

config = {
    'development': DevelopmentConfig
}