# finding members by name, and one name for one person
exec(open('t19.py').read().split("with sync_playwright")[0])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_context(viewport={'width':390,'height':780}).new_page();g.on('pageerror',lambda e:ERR.append(str(e)));g.route('**/fonts.g*/**',lambda r:r.abort());g.add_init_script(FONT);g.goto(U+'?as=u2');g.wait_for_selector('.onc');g.wait_for_timeout(400);g.click('[data-a=frgo]')
    for q in['س','ود','FAI','fa','٩','9','zzz','<b>']:
        g.fill('#frs',q);print(q,g.evaluate("[...document.querySelectorAll('#frr .fro b')].map(e=>e.textContent)"),end=' | ')
    g.fill('#frs','س');g.click('#frr [data-a=fadd]');g.wait_for_timeout(500);g.fill('#frs','س');print('\nafter asking:',g.inner_text('#frr').split());g.wait_for_timeout(200);g.screenshot(path='shots/t_search.png',full_page=True)
    # a fifth person tries names that are taken, also dressed up
    h=b.new_context().new_page();h.route('**/fonts.g*/**',lambda r:r.abort());h.goto(U);h.evaluate("sessionStorage.setItem('next','u9')");h.wait_for_selector('.gg');h.click('.gg');h.wait_for_selector('#gi');h.fill('#gi','shella');h.click('button[type=submit]');h.wait_for_selector('form[data-k=name]')
    for n in['Faisal','faisal','FAISAL','سعود_9','سعود_٩','عبداللة','محمد']:
        h.fill('#gi',n);h.click('button[type=submit]');h.wait_for_timeout(350);print(n,'->',h.inner_text('#ge') if h.locator('#ge').count() else 'ACCEPTED')
    print('straight to the database',h.evaluate("N.set('names/faisal','u9').then(()=>'WROTE').catch(()=>'refused')"),h.evaluate("N.set('users/u9',{n:'Faisal',k:'faisal',at:1}).then(()=>'WROTE').catch(()=>'refused')"),h.evaluate("N.set('names/newkey','u9').then(()=>N.set('users/u9',{n:'Faisal',k:'newkey',at:1})).then(()=>'WROTE').catch(()=>'refused')"),ERR)
