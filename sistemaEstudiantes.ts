interface IEstudiante {
  id: number
  nombre: string
  edad: number
  carrera: string
  activo: boolean
  promedio: number
}

interface IResultado<T> {
  ok: boolean
  mensaje: string
  data?: T
}

class Estudiante implements IEstudiante {
  id: number
  nombre: string
  edad: number
  carrera: string
  activo: boolean
  promedio: number

  constructor(id: number, nombre: string, edad: number, carrera: string, promedio: number) {
    this.id = id
    this.nombre = nombre
    this.edad = edad
    this.carrera = carrera
    this.promedio = promedio
    this.activo = true
  }
}

class SistemaEstudiantes {
  private estudiantes: Estudiante[] = []

  agregar(est: Estudiante): IResultado<Estudiante> {
    for (let i = 0; i < this.estudiantes.length; i++) {
      if (this.estudiantes[i].id === est.id) {
        return { ok: false, mensaje: "ID repetido" }
      }
    }

    if (est.edad < 15 || est.edad > 80) {
      return { ok: false, mensaje: "Edad no válida" }
    }

    if (est.promedio < 0 || est.promedio > 10) {
      return { ok: false, mensaje: "Promedio no válido" }
    }

    this.estudiantes.push(est)
    return { ok: true, mensaje: "Estudiante agregado", data: est }
  }

  listar(): Estudiante[] {
    return this.estudiantes
  }

  buscarPorId(id: number): IResultado<Estudiante> {
    for (let i = 0; i < this.estudiantes.length; i++) {
      if (this.estudiantes[i].id === id) {
        return { ok: true, mensaje: "Estudiante encontrado", data: this.estudiantes[i] }
      }
    }
    return { ok: false, mensaje: "Estudiante no encontrado" }
  }

  actualizarPromedio(id: number, nuevoPromedio: number): IResultado<Estudiante> {
    if (nuevoPromedio < 0 || nuevoPromedio > 10) {
      return { ok: false, mensaje: "Promedio no válido" }
    }

    for (let i = 0; i < this.estudiantes.length; i++) {
      if (this.estudiantes[i].id === id) {
        this.estudiantes[i].promedio = nuevoPromedio
        return { ok: true, mensaje: "Promedio actualizado", data: this.estudiantes[i] }
      }
    }

    return { ok: false, mensaje: "Estudiante no encontrado" }
  }

  cambiarEstado(id: number, activo: boolean): IResultado<Estudiante> {
    for (let i = 0; i < this.estudiantes.length; i++) {
      if (this.estudiantes[i].id === id) {
        this.estudiantes[i].activo = activo
        return { ok: true, mensaje: "Estado actualizado", data: this.estudiantes[i] }
      }
    }
    return { ok: false, mensaje: "Estudiante no encontrado" }
  }

  listarActivos(): Estudiante[] {
    let activos: Estudiante[] = []
    for (let i = 0; i < this.estudiantes.length; i++) {
      if (this.estudiantes[i].activo) {
        activos.push(this.estudiantes[i])
      }
    }
    return activos
  }

  promedioGeneral(): number {
    let suma = 0
    for (let i = 0; i < this.estudiantes.length; i++) {
      suma += this.estudiantes[i].promedio
    }

    if (this.estudiantes.length === 0) {
      return 0
    }

    return suma / this.estudiantes.length
  }
}

function mostrarMenu(): void {
  console.log("Sistema de Gestión de Estudiantes")
}

function ejecutarDemo(sistema: SistemaEstudiantes): void {
  const e1 = new Estudiante(1, "jhon", 20, "Sistemas", 8.5)
  const e2 = new Estudiante(2, "erick", 22, "Derecho", 7.8)
  const e3 = new Estudiante(3, "danilo", 19, "Medicina", 9.2)
  const e4 = new Estudiante(3, "danilo", 19, "Medicina", 9.2)

  console.log(sistema.agregar(e1))
  console.log(sistema.agregar(e2))
  console.log(sistema.agregar(e3))

  console.log("Lista de estudiantes")
  console.log(sistema.listar())

  console.log("Buscar estudiante ID 2")
  console.log(sistema.buscarPorId(2))

  console.log("Actualizar promedio ID 1")
  console.log(sistema.actualizarPromedio(1, 9.0))

  console.log("Cambiar estado a inactivo ID 2")
  console.log(sistema.cambiarEstado(2, false))

  console.log("Estudiantes activos")
  console.log(sistema.listarActivos())

  console.log("Promedio general")
  console.log(sistema.promedioGeneral())
}

const sistema = new SistemaEstudiantes()
mostrarMenu()
ejecutarDemo(sistema)
