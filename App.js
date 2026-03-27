import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';

export default function App() {
  const [mensajes, setMensajes] = useState([]);

  useEffect(() => {
    const tempIntervalo = setInterval(() => {
      const folioRandom = Math.floor(Math.random() * 900000) + 100000;

      setMensajes(anterior => {
        const nuevo = {
          key: Date.now().toString(),
          texto: `AMIGO\n-$600,777 USD\nFolio: ${folioRandom}`,
          leido: false
        };
        return [nuevo, ...anterior];
      });
    }, 5000); 

    return () => clearInterval(tempIntervalo);
  }, []);

  const contarPendientes = mensajes.filter(m => !m.leido).length;

  const verMensaje = (key) => {
    setMensajes(anterior =>
      anterior.map(m =>
        m.key === key ? { ...m, leido: true } : m
      )
    );
  };

  const borrarMensaje = (key) => {
    setMensajes(anterior => anterior.filter(m => m.key !== key));
  };

  const todoLeido = () => {
    setMensajes(anterior => anterior.map(m => ({ ...m, leido: true })));
  };

  const renderItems = ({ item }) => (
    <View style={[styles.circulo, item.leido ? styles.circuloLeido : styles.circuloNuevo]}>
      <TouchableOpacity
        style={styles.areaClick}
        onPress={() => verMensaje(item.key)}
        disabled={item.leido}
      >
        <Text style={[styles.textoMensaje, item.leido && styles.textoLeido]} numberOfLines={4}>
          {item.texto}
        </Text>
        <Text style={styles.textoEstado}>
          {item.leido ? 'VISTO' : '¡URGENTE!'}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.botonBorrar}
        onPress={() => borrarMensaje(item.key)}
      >
        <Text style={styles.textoBotonBorrar}>ELIMINAR</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.principal}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      
      <View style={styles.cabecera}>
        <View>
          <Text style={styles.titulo}>OSO HEB</Text>
          <Text style={styles.subtitulo}>Servicios Financieros</Text>
        </View>
        <View style={styles.globoNotif}>
          <Text style={styles.textoGlobo}>{contarPendientes}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.botonAccion} onPress={todoLeido}>
        <Text style={styles.textoBotonAccion}>VALIDAR TODO PENDIENTE</Text>
      </TouchableOpacity>

      <FlatList
        data={mensajes}
        keyExtractor={item => item.key}
        numColumns={2}
        columnWrapperStyle={styles.filaCirculos}
        contentContainerStyle={styles.listaContenedor}
        renderItem={renderItems}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  principal: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  cabecera: {
    paddingTop: 15,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#171717',
    borderBottomWidth: 1,
    borderColor: '#8A0303',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#E5E5E5',
  },
  subtitulo: {
    fontSize: 12,
    color: '#8A0303',
    fontWeight: 'bold',
  },
  globoNotif: {
    backgroundColor: '#8A0303',
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoGlobo: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  botonAccion: {
    marginHorizontal: 15,
    marginVertical: 15,
    backgroundColor: '#171717', 
    padding: 16,
    borderRadius: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#8A0303',
  },
  textoBotonAccion: {
    color: '#8A0303',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
  },
  listaContenedor: {
    paddingHorizontal: 10,
    paddingBottom: 30,
  },
  filaCirculos: {
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  circulo: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#171717',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  circuloNuevo: {
    borderColor: '#8A0303',
  },
  circuloLeido: {
    borderColor: '#333333', 
    opacity: 0.5,
  },
  areaClick: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    width: '100%',
    paddingBottom: 20, 
  },
  textoMensaje: {
    fontSize: 14,
    color: '#E5E5E5',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 5,
    paddingHorizontal: 10,
  },
  textoLeido: {
    color: '#737373',
    textDecorationLine: 'line-through',
  },
  textoEstado: {
    fontSize: 11,
    color: '#8A0303',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  botonBorrar: {
    backgroundColor: '#1F1F1F', 
    width: '100%',
    paddingVertical: 10,
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#262626',
    position: 'absolute',
    bottom: 0,
  },
  textoBotonBorrar: {
    color: '#525252',
    fontWeight: 'bold',
    fontSize: 10,
  }
});