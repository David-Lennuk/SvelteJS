<script context="module">
    export async function preload(_page, session) {
        if (session && session.token) {
            this.redirect(302, '/');
        }
    }

</script>


<script>
    import { goto, stores } from '@sapper/app';
    import ListErrors from '../_components/ListErrors.svelte';

    const { session } = stores();

    let username = '';
    let password = '';
    let errors = null;

    async function submit(event) {
        try {
            const res = await fetch('/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const response = await res.json();

            errors = response.errors || null;
            if (response && response.token) {
                goto('/');
            } else if (response && response.error) {
                errors = { general: [response.error] };
            }
        } catch (e) {
            errors = { general: ['Network error. Please try again.'] };
        }
    }
</script>

<svelte:head>
    <title>Sign in • Barbank</title>
</svelte:head>

<div class="auth-page">
    <div class="container page">
        <div class="row">
            <div class="col-md-6 offset-md-3 col-xs-12">
                <h1 class="text-xs-center">Sign In</h1>
                <p class="text-xs-center">
                    <a href="/register">Need an account?</a>
                </p>

                {#if errors}
                    <div class="alert alert-danger" role="alert"><ListErrors {errors}/></div>
                {/if}

                <form on:submit|preventDefault={submit}>
                    <fieldset class="form-group">
                        <input class="form-control form-control-lg" type="text" required placeholder="Username" bind:value={username}>
                    </fieldset>
                    <fieldset class="form-group">
                        <input class="form-control form-control-lg" type="password" required placeholder="Password" bind:value={password}>
                    </fieldset>
                    <button class="btn btn-lg btn-primary pull-xs-right" type="submit">
                        Sign in
                    </button>
                </form>
            </div>
        </div>
    </div>
</div>