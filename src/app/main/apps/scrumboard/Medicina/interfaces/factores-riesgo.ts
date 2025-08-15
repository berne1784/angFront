export interface FactoresRiesgo {
    IdFichaIngreso?: number;
    UsuarioCreacion?: number;
    PuestoTrabajo: string;
    PuestoActividades: string;
    RiesgoFisico: string[];
    RiesgoMecanico: string[];
    RiesgoQuimico: string[];
    RiesgoBiologico: string[];
    RiesgoErgonomico: string[];
    RiesgoPsicosocial: string[];
    MedidasPreventivas: string;
}
