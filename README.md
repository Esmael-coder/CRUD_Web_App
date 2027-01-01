# CRUD de contactos

Aplicação web para registar, consultar, atualizar e eliminar contactos. A interface é feita com HTML, CSS e JavaScript; a API usa Flask e guarda os dados numa base SQLite local.

## Funcionalidades

- Registar contactos.
- Consultar a lista de contactos.
- Atualizar nome, email, telefone e empresa.
- Eliminar contactos.
- Exibir a mensagem do contacto na lista. A mensagem não é editável no formulário de atualização.
- Impedir o registo de emails já utilizados.

## Tecnologias e bibliotecas

- **Frontend:** HTML, CSS e JavaScript.
- **Backend:** Python, Flask, Flask-CORS e Pydantic.`email-validator`, usado pela validação `EmailStr` do Pydantic.
- **Base de dados:** SQLite.

As dependências do servidor estão em [`server/requirements.txt`](server/requirements.txt).

## Como executar

É necessário ter Python 3 instalado.

### 1. Iniciar a API

No terminal:

```bash
cd server
python3 -m venv venv
source venv/bin/activate
python3 -m pip install -r requirements.txt
python3 app.py
```

No Windows PowerShell, use `py -m venv venv` e `.\venv\Scripts\Activate.ps1` para criar e ativar o ambiente virtual.

A API fica disponível em `http://localhost:5152`. Na primeira execução, a base de dados SQLite é criada automaticamente em `server/instance/database.db`.

### 2. Iniciar a interface

inicie com live server ou execute o ficheiro index.html diretamente.


## Regras dos formulários

Os dados são validados no frontend e novamente no servidor:

- Todos os campos são obrigatórios.
- Email deve ter um formato válido e não pode estar associado a outro contacto.
- Telefone deve ter 9 dígitos, em grupos de três, com espaços opcionais (por exemplo, `123 456 789` ou `123456789`).
- Empresa pode ter no máximo 50 caracteres.
- Mensagem pode ter no máximo 100 caracteres.
- Ao atualizar um contacto, a mensagem existente é preservada.

## Rotas da API

| Método | Rota | Operação |
| --- | --- | --- |
| `GET` | `/contacts` | Lista todos os contactos |
| `GET` | `/contacts/<contact_id>` | Consulta um contacto |
| `POST` | `/contacts/register` | Regista um contacto |
| `PUT` | `/contacts/update/<contact_id>` | Atualiza um contacto |
| `DELETE` | `/contacts/delete/<contact_id>` | Elimina um contacto |

