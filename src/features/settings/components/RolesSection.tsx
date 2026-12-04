import { Icon } from '@/components/ui/Icon';
import { Panel } from '@/components/ui/Panel';
import { Table } from '@/components/ui/Table';
import { copy } from '@/config/copy';
import { can, permissions } from '@/features/session/permissions';
import { roles } from '@/features/session/types';

const text = copy.settings.roles;

/** Read-only matrix of what each role may do. Derived from the same table the app enforces. */
export function RolesSection() {
  return (
    <Panel title={text.title} flush>
      <p className="px-6 pb-3 text-fg-muted">{text.description}</p>
      <Table caption={text.caption}>
        <thead>
          <tr>
            <th scope="col">{text.permissionColumn}</th>
            {roles.map((role) => (
              <th key={role} scope="col" className="text-center">
                {copy.roles[role]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {permissions.map((permission) => (
            <tr key={permission}>
              <th scope="row" className="!bg-transparent !text-sm !font-medium !text-fg">
                {text.permissions[permission]}
              </th>
              {roles.map((role) => (
                <td key={role} className="text-center">
                  {can(role, permission) ? (
                    <>
                      <Icon name="check" className="mx-auto text-success" />
                      <span className="sr-only">{text.allowed}</span>
                    </>
                  ) : (
                    <>
                      <span aria-hidden="true" className="text-fg-muted">
                        —
                      </span>
                      <span className="sr-only">{text.notAllowed}</span>
                    </>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
    </Panel>
  );
}
