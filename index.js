import express from "express";

const host = "0.0.0.0";
const port = 3000;
const app = express();

var dadosFornecedor = [];

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link
      href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
      rel="stylesheet"
      integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB"
      crossorigin="anonymous"
    />
    <title>Document</title>
  </head>
  <body>
    <div
      class="d-flex justify-content-center mw-100 mt-5"
      style="max-width: 580px"
    >
      <div class="d-flex row gap-3">
      <a href="/cadastro">
        <button type="button" class="btn btn-primary btn-lg">
          CADASTRAR-SE
        </button>
    </a>
        <a href="/login"><button type="button" class="btn btn-secondary btn-lg">LOGIN</button></a>
        <a href="/logout"><button type="button" class="btn btn-primary btn-lg" name="log">LOGOUT</button></a>
        <a href="/lista"><button type="button" class="btn btn-secondary btn-lg">
        
          VER LISTA DE EMPRESAS
          
        </button>
        </a>
      </div>
    </div>
  </body>
  <script
    src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"
    integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI"
    crossorigin="anonymous"
  ></script>
</html>
            `);
});

app.get("/cadastro", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="pt-br">
  <head>
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1, shrink-to-fit=no"
    />
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
  </head>
  
  <body>
  <div class="form-row mx-auto text-center m-5 container"> <form method="POST" action="/empresa"> <h1>Informações</h1>

        <label class="label--desc">CADASTRO DE FORNECEDOR</label>
    
        </div> <div class="form-row">
            <div class="name">CNPJ</div>
            <div class="input-group mb-3">
                <input class="form-control" type="text" name="cnpj" placeholder="" />
            </div>
        </div>
        </div> <div class="form-row">
            <div class="name">Razão Social ou Nome do Fornecedor</div>
            <div class="input-group mb-3">
                <input class="form-control" type="text" name="social" />
            </div>
        </div>
        </div> <div class="form-row">
            <div class="name">Nome Fantasia</div>
            <div class="input-group mb-3">
                <input class="form-control" type="text" name="fantasia" />
            </div>
        </div>
        </div> <div class="form-row">
            <div class="name">Endereço</div>
            <div class="input-group mb-3">
                <input class="form-control" type="text" name="endereco" placeholder="Bairro, Rua, Número" />
            </div>
        </div> 
        <div class="form-row form-floating">
            <div class="name">UF</div>
            <select class="form-select" name="opcoes">
                <option disabled="disabled" selected="selected">Escolha uma opção</option>
                    <option value="1">AC</option>
                    <option value="2">AL</option>
                    <option value="3">AP</option>
                    <option value="4">AM</option>
                    <option value="5">BA</option>
                    <option value="6">CE</option>
                    <option value="1">DF</option>
                    <option value="2">ES</option>
                    <option value="3">GO</option>
                    <option value="4">MA</option>
                    <option value="5">MT</option>
                    <option value="6">MS</option>
                    <option value="1">MG</option>
                    <option value="2">PA</option>
                    <option value="3">PB</option>
                    <option value="4">PR</option>
                    <option value="5">PE</option>
                    <option value="6">PI</option>
                    <option value="1">RJ</option>
                    <option value="2">RN</option>
                    <option value="3">RS</option>
                    <option value="4">RO</option>
                    <option value="5">RR</option>
                    <option value="6">SC</option>
                    <option value="1">SP</option>
                    <option value="2">SE</option>
                    <option value="3">TO</option>
                </select>
            <div class="select-dropdown"></div>
        </div> <div class="form-row">
            <div class="name">CEP</div>
            <div class="input-group mb-3">
                <input class="form-control" type="number" name="cep"/>
                <label class="label--desc"></label>
            </div>
        </div> <div class="form-row">
            <div class="name">E-mail</div>
            <div class="input-group mb-3">
                <input class="form-control" type="text" name="email"/>
            </div>
        </div>
        <div class="form-row">
            <div class="name">Telefone</div>
            <div class="input-group mb-3">
                <input class="form-control" type="number" name="phone"/>
            </div>
        </div>
            
            <div>
                <button class="btn btn-success" type="submit">Registrar</button>
            </div>
        </div>
        </form>
          </div>
  
  </body>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
            `);
});

app.get("/logout", (req, res) => {
  res.send(`
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
    <div class="container mt-5 text-center">
      <div class="alert alert-info">
        <h3>Logout efetuado com sucesso!</h3>
      </div>
      <a href="/" class="btn btn-primary">Voltar para o Menu</a>
    </div>
  `);
});

app.get("/login", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="pt-br">
  <head>
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1, shrink-to-fit=no"
    />
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
  </head>
  
  <body>
  <div class="form-row mx-auto text-center m-5 container"> <form method="POST" action="/login_ver"> <h1>LOGIN</h1>
    
        </div> <div class="form-row">
            <div class="name">E-mail</div>
            <div class="input-group mb-3">
                <input class="form-control" type="text" name="email" placeholder="exemplo@exemplo.com" />
            </div>
        </div>
        </div> <div class="form-row">
            <div class="name">Senha</div>
            <div class="input-group mb-3">
                <input class="form-control" type="password" name="senha" placeholder="*****" />
            </div>
            
            <div>
                <button class="btn btn-success" type="submit">Entrar</button>
            </div>
        </div>
         </form>
          </div>
  
  </body>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
            `);
});

app.post("/login_ver", (req, res) => {
  const email = req.body.email;
  const senha = req.body.senha;

  if (!email || !senha) {
    let login = `
<html lang="pt-br">
  <head>
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1, shrink-to-fit=no"
    />
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
  </head>
  
  <body>
  <div class="form-row mx-auto text-center m-5 container"> <form method="POST" action="/login_ver"> <h1>LOGIN</h1>
    
        </div> <div class="form-row">
            <div class="name">E-mail</div>
            <div class="input-group mb-3">
                <input class="form-control" type="text" name="email" placeholder="exemplo@exemplo.com" />
            `;
    if (!email) {
      login += `<div class="alert alert-warning" role="alert">
  Preencha o seu e-mail!
</div>`;
    }
    login += `</div>
        </div>
        </div> <div class="form-row">
            <div class="name">Senha</div>
            <div class="input-group mb-3">
                <input class="form-control" type="password" name="senha" placeholder="*****" />`;
    if (!senha) {
      login += `<div class="alert alert-warning" role="alert">
      Preencha uma senha!
</div>`;
    }
    login += `</div>
            
            <div>
                <button class="btn btn-success" type="submit">Entrar</button>
            </div>
        </div>
         </form>
          </div>
  
  </body>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>`;
    res.write(login);
    res.end();
  } else {
    let loginS = `<!DOCTYPE html>
<html lang="pt-br">
  <head>
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1, shrink-to-fit=no"
    />
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
  </head>
  
  <body>
  <div class="form-row mx-auto text-center m-5 container"> <form method="POST" action="/login_ver"> <h1>LOGIN</h1>
    
        </div> <div class="form-row">
            <div class="name">E-mail</div>
            <div class="input-group mb-3">
                <input class="form-control" type="text" name="email" placeholder="exemplo@exemplo.com" />
            </div>
        </div>
        </div> <div class="form-row">
            <div class="name">Senha</div>
            <div class="input-group mb-3">
                <input class="form-control" type="password" name="senha" placeholder="*****" />
            </div>
            
            <div>
                <button class="btn btn-success" type="submit">Entrar</button>
            </div>
            <div class="alert alert-success" role="alert">
      Login efetuado com sucesso!
</div>
        </div>
         </form>
          </div>
  
  </body>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
            `;

    res.write(loginS);
    res.end();
  }
});

app.post("/empresa", (req, res) => {
  const cnpj = req.body.cnpj;
  const social = req.body.social;
  const fantasia = req.body.fantasia;
  const endereco = req.body.endereco;
  const opcoes = req.body.opcoes;
  const cep = req.body.cep;
  const email = req.body.email;
  const phone = req.body.phone;

  if (
    !cnpj ||
    !social ||
    !fantasia ||
    !endereco ||
    !opcoes ||
    !cep ||
    !email ||
    !phone
  ) {
    let html = `<!DOCTYPE html>
<html lang="pt-br">
  <head>
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1, shrink-to-fit=no"
    />
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
  </head>
  
  <body>
  <div class="form-row mx-auto text-center m-5 container"> <form method="POST" action="/empresa"> <h1>Informações</h1>

        <label class="label--desc">CADASTRO DE FORNECEDOR</label>
    
        </div> <div class="form-row">
            <div class="name">CNPJ</div>
            <div class="input-group mb-3">
                <input class="form-control" type="text" name="cnpj" placeholder="" />
            </div> `;
    if (!cnpj) {
      html += `<div class="alert alert-warning" role="alert">
  Escreva o seu CNPJ!
</div>`;
    }
    html += `
        </div>
        </div> <div class="form-row">
            <div class="name">Razão Social ou Nome do Fornecedor</div>
            <div class="input-group mb-3">
                <input class="form-control" type="text" name="social" />
            </div>`;
    if (!social) {
      html += `<div class="alert alert-warning" role="alert">
  Escreva um nome!
</div>`;
    }
    html += `
        </div>
        </div> <div class="form-row">
            <div class="name">Nome Fantasia</div>
            <div class="input-group mb-3">
                <input class="form-control" type="text" name="fantasia" />
            </div>`;
    if (!fantasia) {
      html += `<div class="alert alert-warning" role="alert">
  Escreva um nome!
</div>`;
    }
    html += `
        </div>
        </div> <div class="form-row">
            <div class="name">Endereço</div>
            <div class="input-group mb-3">
                <input class="form-control" type="text" name="endereco" placeholder="Bairro, Rua, Número" />
            </div>`;

    if (!endereco) {
      html += `<div class="alert alert-warning" role="alert">
  Escreva o seu endereço!
</div>`;
    }
    html += `
        </div> 
        <div class="form-row form-floating">
            <div class="name">UF</div>
            <select class="form-select" name="opcoes">
                <option disabled="disabled" selected="selected">Escolha uma opção</option>
                    <option value="1">AC</option>
                    <option value="2">AL</option>
                    <option value="3">AP</option>
                    <option value="4">AM</option>
                    <option value="5">BA</option>
                    <option value="6">CE</option>
                    <option value="1">DF</option>
                    <option value="2">ES</option>
                    <option value="3">GO</option>
                    <option value="4">MA</option>
                    <option value="5">MT</option>
                    <option value="6">MS</option>
                    <option value="1">MG</option>
                    <option value="2">PA</option>
                    <option value="3">PB</option>
                    <option value="4">PR</option>
                    <option value="5">PE</option>
                    <option value="6">PI</option>
                    <option value="1">RJ</option>
                    <option value="2">RN</option>
                    <option value="3">RS</option>
                    <option value="4">RO</option>
                    <option value="5">RR</option>
                    <option value="6">SC</option>
                    <option value="1">SP</option>
                    <option value="2">SE</option>
                    <option value="3">TO</option>
                </select>
            <div class="select-dropdown"></div>`;
    if (!opcoes) {
      html += `<div class="alert alert-warning" role="alert">
  Selecione uma opção!
</div>`;
    }
    html += `  
        </div> <div class="form-row">
            <div class="name">CEP</div>
            <div class="input-group mb-3">
                <input class="form-control" type="number" name="cep"/>
                <label class="label--desc"></label>
            </div>`;
    if (!cep) {
      html += `<div class="alert alert-warning" role="alert">
  Preencha o seu CEP!
</div>`;
    }
    html += `
        </div> <div class="form-row">
            <div class="name">E-mail</div>
            <div class="input-group mb-3">
                <input class="form-control" type="text" name="email"/>
            </div>`;

    if (!email) {
      html += `<div class="alert alert-warning" role="alert">
  Coloque o seu e-mail!
</div>`;
    }
    html += `</div>
        <div class="form-row">
            <div class="name">Telefone</div>
            <div class="input-group mb-3">
                <input class="form-control" type="number" name="phone"/>
            </div>`;
    if (!phone) {
      html += `<div class="alert alert-warning" role="alert">
  Coloque o seu numero de telefone!
</div>`;
    }
    html += `
        </div>
            
            <div>
                <button class="btn btn-success" type="submit">Registrar</button>
            </div>
        </div>
         </form>
          </div>
  
  </body>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
            `;

    res.write(html);
    res.end();
  } else {
    dadosFornecedor.push({
      cnpj: cnpj,
      social: social,
      fantasia: fantasia,
      endereco: endereco,
      opcoes: opcoes,
      cep: cep,
      email: email,
      phone: phone,
    });
    res.redirect("/lista");
  }
});

app.get("/lista", (req, res) => {
  res.write(`<html lang="pt-br">
            <head>
                <meta charset="utf-8">
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">

            </head>

            <body>
                <div class="container mt-5">
                
                <table class="table table-dark table-striped-columns">
                  <thead>
                    <tr>
                      <th scope= "col">CNPJ</th>
                      <th scope= "col">Razão Social</th>
                      <th scope= "col">Nome Fantasia</th>
                      <th scope= "col">Endereço</th>
                      <th scope= "col">UF</th>
                      <th scope= "col">CEP</th>
                      <th scope= "col">E-mail</th>
                      <th scope= "col">Telefone</th>
                  </thead>
                  <tbody>`);

  for (let i = 0; i < dadosFornecedor.length; i++) {
    const fornecedor = dadosFornecedor[i];
    res.write(`<tr>
        <td>${fornecedor.cnpj}</td>
        <td>${fornecedor.social}</td>
        <td>${fornecedor.fantasia}</td>
        <td>${fornecedor.endereco}</td>
        <td>${fornecedor.opcoes}</td>
        <td>${fornecedor.cep}</td>
        <td>${fornecedor.email}</td>
        <td>${fornecedor.phone}</td>
      </tr>`);
  }

  res.write(`
    </tbody>
    </table>
    <a href="/" class="btn btn-success">Voltar para o menu</a>
    </div>
    </body>
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
        </html>
        `);

  res.end();
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://${host}:${port}`);
});
