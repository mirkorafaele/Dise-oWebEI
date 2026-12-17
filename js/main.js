/*
 * Cumplimiento de criterio jQuery:
 * Todos los plugins se inicializan dentro de $(document).ready()
 * y jQuery se carga una sola vez antes que los plugins en cada HTML.
 */

$(document).ready(function () {

    // 1. PLUGIN: bxSlider (Galería/slider en entrenamiento.html y/o index.html)
    if ($('.bxslider').length > 0) {
        $('.bxslider').bxSlider({
            auto: true,
            pause: 3500,
            mode: 'fade',
            captions: true,
            adaptiveHeight: true
        });
    }

    // 2. PLUGIN: FontFlex (Ajuste dinámico de tamaño de texto según ancho de pantalla)
    // Se aplica al contenedor principal de textos descriptivos
    if ($('.texto-flexible').length > 0) {
        $('.texto-flexible').fontFlex(15, 20, 45);
    }

    // 3. PLUGIN: SweetAlert2 (Alertas interactivas al elegir plan o enviar formulario)
    // Botones de selección de plan en planes.html
    $('.btn-elegir-plan').on('click', function (e) {
        e.preventDefault();
        const plan = $(this).data('plan');
        const precio = $(this).data('precio');

        Swal.fire({
            title: '¡Excelente elección!',
            html: `Has seleccionado el <b>${plan}</b> por <b>${precio}/mes</b>.<br>Te redirigiremos al formulario de inscripción.`,
            icon: 'success',
            showCancelButton: true,
            confirmButtonColor: '#dc3545',
            cancelButtonColor: '#6c757d',
            confirmButtonText: 'Ir a inscribirme',
            cancelButtonText: 'Seguir viendo'
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.href = 'contacto.html?plan=' + encodeURIComponent(plan);
            }
        });
    });

    // Validación de formulario con Bootstrap + confirmación SweetAlert2 en contacto.html
    const $form = $('#formInscripcion');
    if ($form.length > 0) {
        // Si viene un plan desde la URL, lo preselecciona
        const params = new URLSearchParams(window.location.search);
        const planUrl = params.get('plan');
        if (planUrl) {
            $('#planInteres').val(planUrl);
        }

        $form.on('submit', function (event) {
            event.preventDefault();
            event.stopPropagation();

            if (!this.checkValidity()) {
                $(this).addClass('was-validated');
                Swal.fire({
                    icon: 'warning',
                    title: 'Faltan datos',
                    text: 'Por favor, completa correctamente todos los campos obligatorios.',
                    confirmButtonColor: '#dc3545'
                });
            } else {
                const nombre = $('#nombre').val();
                const planSeleccionado = $('#planInteres').val();

                Swal.fire({
                    icon: 'success',
                    title: '¡Inscripción enviada!',
                    html: `Gracias, <b>${nombre}</b>. Recibimos tu solicitud para el <b>${planSeleccionado}</b>. Te contactaremos en breve.`,
                    confirmButtonColor: '#dc3545'
                });

                this.reset();
                $(this).removeClass('was-validated');
            }
        });
    }

});