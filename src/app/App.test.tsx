import { fireEvent, render, screen } from '@testing-library/react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { App } from './App';

vi.mock('../scene/Experience', () => ({
  Experience: () => <div data-testid="experience" />,
}));

vi.mock('./webgl', () => ({
  supportsWebGL: () => true,
}));

describe('App', () => {
  beforeAll(() => {
    Object.defineProperty(document, 'pointerLockElement', {
      configurable: true,
      value: null,
    });
  });

  it('apresenta os controles antes de entrar', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /escritório 1996/i })).toBeVisible();
    expect(screen.getByText('V0 escritório')).toBeVisible();
    expect(screen.getByText('W A S D')).toBeVisible();
    expect(screen.getByText('Esc')).toBeVisible();
  });

  it('entra e reinicia a experiência sem recarregar a página', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /entrar no escritório/i }));
    expect(screen.getByText(/clique na cena para olhar/i)).toBeVisible();

    fireEvent.click(screen.getByRole('button', { name: /recomeçar/i }));
    expect(screen.getByRole('button', { name: /entrar no escritório/i })).toBeVisible();
  });
});
