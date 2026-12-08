// Purrfect Stack | COMP229 | Developers: 301520556, 301526834, 301520306, 301439216, 301533347.
// Exercise the React UI against mocked responses matching backend PR #6.
// @vitest-environment jsdom
import React from 'react';
import {beforeEach,afterEach,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor,cleanup} from '@testing-library/react';
import {App} from './main';

const booking={id:'booking-a',title:'Afternoon visit',catName:'Mochi',status:'confirmed',startDate:'2026-12-10T15:00:00Z',endDate:'2026-12-10T16:00:00Z'};
let requests=[];
beforeEach(()=>{
  requests=[];localStorage.clear();sessionStorage.clear();
  sessionStorage.setItem('cafe-token','a.'+btoa(JSON.stringify({id:'user-a'}))+'.c');
  HTMLDialogElement.prototype.showModal=function(){this.open=true;};
  vi.stubGlobal('fetch',vi.fn(async(url,options)=>{
    requests.push({url,options});
    let data=[];
    if(url.endsWith('/history'))data=[{username:'gyubin',action:'updated',comment:'Moved to the afternoon.',date:'2026-12-06T15:00:00Z'}];
    else if(url.endsWith('/api/bookings'))data=[booking];
    else if(url.endsWith('/api/users/user-a'))data={firstName:'Gyubin',lastName:'Mun',email:'user@example.com',username:'gyubin'};
    return {ok:true,status:200,json:async()=>({success:true,data})};
  }));
});
afterEach(()=>{cleanup();vi.unstubAllGlobals();});

async function dashboard(){render(<App/>);fireEvent.click(screen.getByRole('button',{name:'Dashboard'}));await screen.findByRole('button',{name:'History'});}
it('loads authenticated history including username, action, date and comment',async()=>{
  await dashboard();fireEvent.click(screen.getByRole('button',{name:'History'}));
  await screen.findByText('Moved to the afternoon.');expect(screen.getByText('gyubin')).toBeTruthy();expect(screen.getByText('updated')).toBeTruthy();
  expect(document.querySelector('time').dateTime).toBe('2026-12-06T15:00:00Z');
  expect(requests.find(r=>r.url.endsWith('/history')).options.headers.Authorization).toMatch(/^Bearer /);
});
it('sends an edit comment separately from booking notes',async()=>{
  await dashboard();fireEvent.click(screen.getByRole('button',{name:'Edit reservation'}));
  fireEvent.change(screen.getByLabelText(/Comment about this change/),{target:{value:'New visit time'}});
  fireEvent.click(screen.getByRole('button',{name:'Save changes'}));
  await waitFor(()=>expect(requests.some(r=>r.options.method==='PUT')).toBe(true));
  expect(JSON.parse(requests.find(r=>r.options.method==='PUT').options.body).comment).toBe('New visit time');
});
it('sends cancellation comment in the DELETE JSON body',async()=>{
  await dashboard();fireEvent.click(screen.getByRole('button',{name:'Cancel reservation'}));
  fireEvent.change(screen.getByLabelText(/Comment about this change/),{target:{value:'Plans changed'}});
  fireEvent.click(screen.getByRole('button',{name:'Cancel reservation'}));
  await waitFor(()=>expect(requests.some(r=>r.options.method==='DELETE')).toBe(true));
  expect(JSON.parse(requests.find(r=>r.options.method==='DELETE').options.body)).toEqual({comment:'Plans changed'});
});
it('loads the stored username in Profile',async()=>{
  render(<App/>);fireEvent.click(screen.getByRole('button',{name:'Profile'}));
  await waitFor(()=>expect(screen.getByLabelText('Username').value).toBe('gyubin'));
  expect(screen.getByLabelText('Username').maxLength).toBe(30);
});
it('requires a username at signup while retaining email login',()=>{
  sessionStorage.clear();render(<App/>);fireEvent.click(screen.getByRole('button',{name:'Log in'}));
  fireEvent.click(screen.getByRole('button',{name:'New here? Create an account'}));
  expect(screen.getByLabelText('Username').required).toBe(true);
  expect(screen.getByLabelText('Username').pattern).toBe('[A-Za-z0-9._]{3,30}');
});
