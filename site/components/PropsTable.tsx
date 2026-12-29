import { InlineCode } from '../../src/docs/blocks/shared';
import type { PropTable } from '../lib/types';

export function PropsTable({ table, titled }: { table: PropTable; titled: boolean }) {
  const { name, props, element } = table;
  const others = element === 'HTML' ? 'any HTML attribute' : `every <${element}> attribute`;
  return (
    <>
      {titled && <h3 id={`props-${name.toLowerCase()}`}>{name}</h3>}
      {props.length > 0 && (
        <div
          className="table-scroll props"
          tabIndex={0}
          role="region"
          aria-label={`${name} properties`}
        >
          <table>
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {props.map((prop) => (
                <tr key={prop.name}>
                  <td>
                    <code>{prop.name}</code>
                    {prop.required && <span className="required">required</span>}
                  </td>
                  <td>
                    <code>{prop.type}</code>
                  </td>
                  <td>{prop.defaultValue !== undefined && <code>{prop.defaultValue}</code>}</td>
                  <td>
                    <InlineCode>{prop.description}</InlineCode>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {element && (
        <p>
          {props.length > 0 ? 'Also accepts' : 'Accepts'} {others}.
        </p>
      )}
    </>
  );
}
