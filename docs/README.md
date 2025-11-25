## API Reference 

### Pedidos

#### GET /pedidos
- **Descrição** : Obtém uma lista de pedidos 
- **Response** : Array de pedidos 

#### POST /pedidos 
- **Descrição** : Cria um novo pedido
- **Body** : 
```
{
   
  "idCliente": "idExemplo",
  "dataPedido": "dataExemplo",
  "tipoEntrega": "tipoExemplo",
  "distanciaKm": 0.0,
  "pesoKilo":0.0,
  "valorPorKm":0.0,
  "valorPorKilo": 0.0

}
```

- **Response**:
```
{
    "message": "Pedido criado com sucesso!"      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
} 
```

#### PUT /pedidos
-**Descrição**: Atualiza um pedido já existente
-**Body**: 
```
{
    "nomePedido":"pedidoExemplo"                !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
}
```
-**Response**:
```
{
    "message":"Pedido atualizado com sucesso!"
}
```

#### DELETE /pedidos /idPedido
-**Descrição**: Deleta o pedido com base no Id
- **Response**: 
```
{
    "message":"Pedido deletado com sucesso!"
}
```


### Clientes

#### GET /clientes
- **Descrição** : Obtém uma lista de clientes
- **Response** : Array de clientes

#### POST /clientes
- **Descrição** : Cria um novo cliente
- **Body** : 
```
{
    "nomeCompleto": "nomeExemplo",                    !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    "cpfCliente": "123.456.789-10"
}
```
- **Response**:
```
{
	"message": "Cliente cadastrado com sucesso!"
} 
```
- **Error Response**:
```
{
	"erro": "CPF já cadastrado!"
}

```
#### PUT /clientes
-**Descrição**: Atualiza um cliente já existente
-**Body**: 
```
{
    "nomeCompleto": "clienteExemplo"           !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
}
```
-**Response**:
```
{
    "message":"Cliente atualizado com sucesso!"
}
```

#### DELETE /clientes /idCliente
-**Descrição**: Deleta o cliente com base no Id
- **Response**: 
```
{
    "message":"Cliente deletado com sucesso!"
}
```

### Entregas


#### GET /entregas
- **Descrição** : Obtém uma lista de entregas
- **Response** : Array de entregas

