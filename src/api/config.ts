export const BASE_URL = 'https://aulasoporte-api.aaron-navarro.workers.dev/api';

export const PATH = {
  register: '/auth/register',
  login: '/auth/login',
  list: '/classrooms',
  detail: (id: string) => `/classrooms/${id}`,
  create: (id: string) => `/classrooms/${id}/requests`,
  mine: '/me/requests',
  transition: (id: number) => `/requests/${id}/cancel`,
};

export const UI = {
  title: 'SoporteUTEC',
  catalog: 'Aulas',
  detail: 'Detalle del aula',
  myOperations: 'Mis solicitudes',
  detailRoute: '/classrooms',
  myRoute: '/my-requests',
  submit: 'Enviar solicitud',
  success: 'Solicitud registrada.',
  transitionLabel: 'Cancelar',
  confirm: '¿Cancelar solicitud?',
  transitionSuccess: 'Solicitud cancelada.',
};

export const FORM: {
  kind: 'text' | 'integer';
  label: string;
  key: string;
  min: number;
  max: number;
} = {
  kind: 'text',
  label: 'Descripción del problema',
  key: 'description',
  min: 10,
  max: 200,
};

export const FIELD = {
  id: 'id',
  name: 'name',
  description: 'description',
  operationId: 'id',
  operationName: 'resourceName',
  operationValue: 'description',
  operationStatus: 'status',
};

export const EXTRA = [
  { key: 'building', label: 'Edificio' },
  { key: 'floor', label: 'Piso' },
  { key: 'status', label: 'Estado' },
];

export const RULE = {
  blockedField: 'status',
  blockedValue: 'CLOSED',
  blockedCode: 'RESOURCE_CLOSED',
  blockedMessage: 'El aula está cerrada y no admite solicitudes.',
  transitionEnabled: true,
  allowedStatus: 'ACTIVE',
  invalidStateCode: 'INVALID_STATE',
};
